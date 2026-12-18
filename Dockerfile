FROM ghcr.io/pedro-revez-silva/shelfarr:2026.12.14.1

# Upstream deltas we carry: see patches/README.md for each one and the condition
# that retires it. --fuzz=0 so an image bump that changes the context fails the
# build instead of applying somewhere subtly wrong.
COPY patches /tmp/patches
RUN set -e; \
    apt-get update -qq; \
    apt-get install --no-install-recommends -y -qq patch; \
    for p in /tmp/patches/*.patch; do echo "applying $p"; patch -p1 --fuzz=0 -d /rails < "$p"; done; \
    apt-get purge -y -qq patch; \
    rm -rf /tmp/patches /var/lib/apt/lists /var/cache/apt/archives; \
    cd /rails; \
    SECRET_KEY_BASE_DUMMY=1 ./bin/rails assets:precompile; \
    bundle exec bootsnap precompile -j 1 app/ lib/; \
    chown -R rails:rails /rails
