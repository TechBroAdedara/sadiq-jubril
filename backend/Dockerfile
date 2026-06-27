FROM python:3.12-slim
WORKDIR /backend

COPY --from=ghcr.io/astral-sh/uv:0.10.11 /uv /uvx /bin/

COPY uv.lock pyproject.toml ./
RUN uv sync

COPY . .
COPY alembic.ini ./alembic.ini
COPY alembic ./alembic

EXPOSE 8000

CMD ["/backend/.venv/bin/uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]