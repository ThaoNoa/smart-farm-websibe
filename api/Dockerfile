FROM python:3.11-slim

WORKDIR /app

# system deps (if any) and pip
RUN apt-get update && apt-get install -y build-essential default-libmysqlclient-dev gcc \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

# copy code
COPY . /app

ENV PYTHONUNBUFFERED=1

# default: run uvicorn in api service; fetcher overrides command
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
