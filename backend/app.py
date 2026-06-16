import os
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

from recommendation import recommend
from recommendation import get_popular_books

# 1. Tell Flask to look for your built React app files in a folder named 'static'
app = Flask(__name__, static_folder='static', static_url_path='')

# Enable React ↔ Flask communication
CORS(app)


# 2. Update the Home route to hand over React's index.html page automatically
@app.route("/")
def home():
    return send_from_directory(app.static_folder, 'index.html')


@app.route("/popular")
def popular():
    return jsonify(
        get_popular_books()
    )


@app.route(
    "/recommend",
    methods=["POST"]
)
def recommendation():
    data = request.get_json()
    book_name = data["book"]
    result = recommend(
        book_name
    )
    return jsonify(
        result
    )


# 3. Add a universal catch-all route so your React styles/scripts (JS, CSS) load perfectly
@app.route('/<path:path>')
def serve_static(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')


if __name__ == "__main__":
    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )