#!/bin/bash

echo "[+]CLEARING DOCKER FILES"

docker system prune -f

docker builder prune -f

docker image prune -a -f

echo "[+]Docker cleaned"
