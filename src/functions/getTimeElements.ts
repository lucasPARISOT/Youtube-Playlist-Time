/*
 * ============================================================
 * TIME ELEMENTS
 * ============================================================
 */

function getTimeElements() {
    const timeElements: Element[] = [];
    const playlistVideoRenderers =
        document.querySelectorAll(
            "ytd-playlist-video-renderer"
        );

    playlistVideoRenderers.forEach(
        (renderer) => {
            const badge =
                renderer.querySelector(
                    ".ytBadgeShapeText, " +
                    ".badge-shape-wiz__text"
                );

            if (badge) {
                timeElements.push(badge);
                return;
            }

            const legacyStatus =
                renderer.querySelector(
                    ".thumbnail-overlay-time-status span"
                );

            if (legacyStatus) {
                timeElements.push(legacyStatus);
            }
        }
    );

    if (playlistVideoRenderers.length > 0) {
        return timeElements;
    }

    /*
     * Classic playlists use yt-lockup-view-model items. Match the
     * lockup's watch link against the current playlist ID so unrelated
     * recommendations and advertisements are not counted.
     */
    let playlistId: string | null = null;

    try {
        playlistId =
            new URL(
                window.location.href
            ).searchParams.get("list");
    } catch {
        return timeElements;
    }

    if (!playlistId) {
        return timeElements;
    }

    const seenLockups =
        new Set<Element>();

    const playlistLinks =
        document.querySelectorAll(
            'yt-lockup-view-model a[href*="/watch"]'
        );

    playlistLinks.forEach(
        (link) => {
            const href =
                link.getAttribute("href");

            if (!href) {
                return;
            }

            let linkUrl: URL;

            try {
                linkUrl =
                    new URL(
                        href,
                        "https://www.youtube.com"
                    );
            } catch {
                return;
            }

            if (
                linkUrl.searchParams.get("list") !==
                playlistId ||
                !linkUrl.searchParams.has("index")
            ) {
                return;
            }

            const lockup =
                link.closest(
                    "yt-lockup-view-model"
                );

            if (
                !lockup ||
                seenLockups.has(lockup)
            ) {
                return;
            }

            seenLockups.add(lockup);

            const badge =
                lockup.querySelector(
                    "badge-shape .ytBadgeShapeText, " +
                    "badge-shape .badge-shape-wiz__text, " +
                    "yt-thumbnail-badge-view-model badge-shape div:nth-child(2)"
                );

            if (badge) {
                timeElements.push(badge);
            }
        }
    );

    return timeElements;
}

export default getTimeElements;