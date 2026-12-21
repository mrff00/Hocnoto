def test_health_endpoint(client):
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_missing_url(client):
    response = client.post(
        "/api/notes",
        json={}
    )

    assert response.status_code == 422

def test_invalid_youtube_url(client):
    response = client.post(
        "/api/notes",
        json={
            "url": "not a url"
        }
    )

    assert response.status_code == 400

def test_video_unavailable(client):
    response = client.post(
        "/api/notes",
        json={
            "url": "https://www.youtube.com/watch?v=invalid1234"
        }
    )

    assert response.status_code == 404

def test_transcript_unavailable(client):
    response = client.post(
        "/api/notes",
        json={
            "url": "https://www.youtube.com/watch?v=36YnV9STBqc"
        }
    )

    assert response.status_code == 422


