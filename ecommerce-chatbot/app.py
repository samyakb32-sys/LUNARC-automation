"""
E-Commerce Support Chatbot - Backend Server

This is the main server for our chatbot. It does three simple things:
1. Serves the chat webpage to the browser
2. Loads our store's product and order data from Supabase (our database)
3. Sends the customer's question, along with the store data, to Groq's AI
   model and sends the AI's answer back to the browser
"""

import os
from flask import Flask, render_template, request, jsonify
from groq import Groq
from supabase import create_client
from dotenv import load_dotenv

# Load secrets (API keys, database URL) from a .env file so we never
# hardcode them in code.
load_dotenv()

app = Flask(__name__)
groq_client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
supabase = create_client(
    os.environ.get("SUPABASE_URL"),
    os.environ.get("SUPABASE_KEY"),
)


def load_store_data():
    """Fetch the current product catalog and order list from Supabase."""
    products = supabase.table("products").select("*").execute().data
    orders = supabase.table("orders").select("*").execute().data
    return {"products": products, "orders": orders}


def build_system_prompt(store_data):
    """
    Turn our raw product/order data into instructions the AI can follow.

    We give the AI the full catalog up front so it can answer questions like
    "is X in stock" or "where is my order" without needing a database lookup
    on our side - the AI reads the data directly from this prompt.
    """
    products_text = "\n".join(
        f"- {p['name']} (ID: {p['id']}, Category: {p['category']}, "
        f"Price: Rs.{p['price']}, Stock: {p['stock']} units)"
        for p in store_data["products"]
    )

    orders_text = "\n".join(
        f"- Order {o['order_id']}: {o['product']} - Status: {o['status']} "
        f"(Expected delivery: {o['expected_delivery']})"
        for o in store_data["orders"]
    )

    return f"""You are a friendly customer support assistant for an online store.
Answer customer questions using ONLY the store data below. Be concise and helpful.

If a product has 0 stock, tell the customer it is out of stock and suggest a
similar in-stock product from the same category if one exists.

If the customer asks about an order and gives an order ID, look it up below.
If the order ID is not in the list, say you could not find that order.

If a question is unrelated to shopping, products, or orders, politely say you
can only help with store-related questions.

PRODUCTS:
{products_text}

ORDERS:
{orders_text}
"""


@app.route("/")
def home():
    """Show the chat webpage."""
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    """
    Receive a customer message from the browser, ask Groq's AI for a reply
    using our live Supabase store data as context, and send the reply back.
    """
    user_message = request.json.get("message", "").strip()

    if not user_message:
        return jsonify({"reply": "Please type a message."})

    store_data = load_store_data()
    system_prompt = build_system_prompt(store_data)

    response = groq_client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message},
        ],
        temperature=0.4,
    )

    reply = response.choices[0].message.content
    return jsonify({"reply": reply})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
