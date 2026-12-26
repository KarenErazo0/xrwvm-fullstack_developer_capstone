import os
import requests
from dotenv import load_dotenv

load_dotenv()

backend_url = os.getenv('backend_url', default="http://localhost:3030")
sentiment_analyzer_url = os.getenv(
    'sentiment_analyzer_url', default="http://localhost:5050/")


def get_request(endpoint):
    return requests.get(backend_url + endpoint, timeout=10).json()


def analyze_review_sentiments(text):
    try:
        url = sentiment_analyzer_url + "analyze/" + requests.utils.quote(text)
        return requests.get(url, timeout=10).json()
    except (requests.RequestException, ValueError):
        return {"sentiment": "neutral"}


def post_review(data_dict):
    res = requests.post(
        backend_url + "/insert_review", json=data_dict, timeout=10)
    res.raise_for_status()
    return res.json()
