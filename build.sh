#!/bin/env bash
docker buildx build . -t fastify_dev -f dev.Dockerfile
