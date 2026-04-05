FROM rust:latest AS build
WORKDIR /workspace

COPY Cargo.toml Cargo.lock ./
COPY src ./src
COPY migrations ./migrations

RUN cargo build --release

FROM debian:bookworm-slim
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=build /workspace/target/release/ai-maturity-backend-rust /usr/local/bin/ai-maturity-backend-rust

# Framework data — scoring criteria JSON
COPY data/scoring-criteria.json /app/data/scoring-criteria.json

ENV PORT=3001
ENV FRAMEWORK_DATA_PATH=/app/data/scoring-criteria.json
EXPOSE 3001

CMD ["ai-maturity-backend-rust"]
