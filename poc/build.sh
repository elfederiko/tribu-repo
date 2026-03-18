#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
VERSION_FILE="${SCRIPT_DIR}/build-version.md"
IMAGE="elfederiko/tribu-poc"
PLATFORM="${2:-linux/arm64}"

# Read current version from file
if [[ ! -f "$VERSION_FILE" ]]; then
  echo "Error: ${VERSION_FILE} not found" >&2
  exit 1
fi
CURRENT="$(head -1 "$VERSION_FILE" | tr -d '[:space:]')"

# Parse semver components
IFS='.' read -r MAJOR MINOR PATCH <<< "$CURRENT"

if [[ -z "${1:-}" ]]; then
  # No version specified — auto-increment patch
  PATCH=$((PATCH + 1))
  VERSION="${MAJOR}.${MINOR}.${PATCH}"
else
  VERSION="$1"
  # Parse requested version
  IFS='.' read -r REQ_MAJOR REQ_MINOR REQ_PATCH <<< "$VERSION"

  # Compare: requested must be >= current
  if (( REQ_MAJOR < MAJOR )) || \
     (( REQ_MAJOR == MAJOR && REQ_MINOR < MINOR )) || \
     (( REQ_MAJOR == MAJOR && REQ_MINOR == MINOR && REQ_PATCH < PATCH )); then
    echo "Error: version ${VERSION} is lower than current ${CURRENT}" >&2
    exit 1
  fi
fi

echo "Building ${IMAGE}:${VERSION} for ${PLATFORM}..."

docker buildx build \
  --platform "$PLATFORM" \
  --tag "${IMAGE}:${VERSION}" \
  --tag "${IMAGE}:latest" \
  --push \
  "${SCRIPT_DIR}"

# Save new version
echo "$VERSION" > "$VERSION_FILE"

echo "Done: ${IMAGE}:${VERSION} (${PLATFORM})"
