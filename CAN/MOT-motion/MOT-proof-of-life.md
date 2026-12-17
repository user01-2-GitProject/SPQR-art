# CAN proof-of-life pulse

## Intent

The opening art moves once to catch the eye and establish that the world is
alive. It then glazes into the quiet working canvas. It is not a cinematic intro,
a loading screen, or a continuously animated wallpaper.

## Target

- One GIF or WebM plus a still poster/fallback
- A brief, art-directed handoff from first visible motion to working canvas;
  exact duration must be chosen by reviewing the effect, not guessed
- The glaze overlaps the final movement rather than adding another long hold
- Plays once per deliberate application launch, not on every route or window
- Does not wait for an agent, Bridge, network, or onboarding service
- Keeps tool windows out until the working surface can receive them
- Reduced motion shows one short static beat and proceeds immediately
- Playback failure uses the poster and never blocks the workspace

## State sequence

```text
poster → proof-of-life movement → glaze → working canvas
```

The exact internal frame timing and total duration remain art decisions. The
external contract is that the handoff is bounded, interruptible, and ends before
it becomes an obstacle. Asset duration and on-screen duration are independent:
the application may use only the opening portion of a longer ambient take.

## Existing implementation evidence

The old repository currently uses a 7.93-second MP4 showing continuous subtle
street and crowd movement. Its launch code does not wait for video completion;
the programmed choreography removes the splash after approximately 3.22 seconds:
900 ms wordmark fade-in, 1,500 ms hold, 320 ms wordmark fade-out, and 500 ms
field fade-out. Both arrived in the initial November 15 implementation. No
recorded commit explanation says why the source take is eight seconds. The most
defensible inference is that it is an ambient source clip with headroom, not an
eight-second required wait.

## Done when

The viewer notices life, recognizes the authored world, and reaches a calm,
fully interactive workspace before the flourish becomes an obstacle. The last
visible frame and working canvas must feel like the same place rather than a
video cut to an unrelated application. Approval comes from side-by-side timing
captures reviewed by Jimmy, including the existing 3.22-second behavior.
