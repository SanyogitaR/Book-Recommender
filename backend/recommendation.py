import pickle
import numpy as np
import pandas as pd
import re
from difflib import get_close_matches

# Load models

popular_df = pickle.load(
    open("models/popular.pkl", "rb")
)

pt = pickle.load(
    open("models/pt.pkl", "rb")
)

books = pickle.load(
    open("models/books.pkl", "rb")
)

similarity_scores = pickle.load(
    open("models/similarity_scores.pkl", "rb")
)


def recommend(book_name):

    cleaned_input = re.sub(
        r'[^a-zA-Z0-9 ]',
        '',
        book_name.lower()
    )

    # Exact match

    if book_name in pt.index:
        matched_book = book_name

    else:

        # Partial match

        partial_matches = [
            title for title in pt.index
            if cleaned_input in title.lower()
        ]

        if partial_matches:
            matched_book = partial_matches[0]

        else:

            words = cleaned_input.split()

            best_match = None
            best_score = 0

            for title in pt.index:

                cleaned_title = re.sub(
                    r'[^a-zA-Z0-9 ]',
                    '',
                    title.lower()
                )

                score = sum(
                    word in cleaned_title
                    for word in words
                )

                if score > best_score:
                    best_score = score
                    best_match = title

            if best_match:
                matched_book = best_match
            else:
                return []

    index = np.where(
        pt.index == matched_book
    )[0][0]

    similar_items = sorted(
        list(
            enumerate(
                similarity_scores[index]
            )
        ),
        key=lambda x: x[1],
        reverse=True
    )[1:5]

    data = []

    for i in similar_items:

        temp_df = books[
            books['Book-Title']
            == pt.index[i[0]]
        ]

        item = {
            "title":
            temp_df.drop_duplicates(
                'Book-Title'
            )['Book-Title'].values[0],

            "author":
            temp_df.drop_duplicates(
                'Book-Title'
            )['Book-Author'].values[0],

            "image":
            temp_df.drop_duplicates(
                'Book-Title'
            )['Image-URL-M'].values[0]
        }

        data.append(item)

    return data


def get_popular_books():

    books_list = []

    for _, row in popular_df.iterrows():

        books_list.append({

            "title":
            row['Book-Title'],

            "author":
            row['Book-Author'],

            "image":
            row['Image-URL-M'],

            "rating":
            round(
                row['avg_rating'],
                2
            )
        })

    return books_list