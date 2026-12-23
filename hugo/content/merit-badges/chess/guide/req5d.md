---
title: "King & Pawn Endgames"
layout: guide
group_title: "5. Tactics & Endgames"
req_number: "5d"
prev: "/merit-badges/chess/guide/req5c/"
prev_title: "Checkmate with Major Pieces"
next: "/merit-badges/chess/guide/req5e/"
next_title: "Solving Mate Problems"
---

{{< drg/requirement number="5d" />}}

This requirement teaches you the most important concept in king-and-pawn endgames: **opposition**. The same starting position produces completely different results depending on who moves first — a perfect demonstration of zugzwang.

## The Setup

```
8  · · · · · · · ·
7  · · · · · · · ·
6  · · · · ♚ · · ·
5  · · · · · · · ·
4  · · · ♔ · · · ·
3  · · · · ♙ · · ·
2  · · · · · · · ·
1  · · · · · · · ·
   a b c d e f g h
```

White King on d4, White Pawn on e3, Black King on e6.

## What Is Opposition?

When two kings stand on the same file or rank with exactly **one square between them**, they are in **opposition**. The player whose turn it is to move is at a disadvantage — they must step aside, allowing the other king to advance.

In this position, the kings are not in opposition yet: White's is on the d-file and Black's is on the e-file. Whoever moves first can **take** the opposition, and that decides the result.

## Position 1: White to Move — White Wins

{{< drg/requirement number="5d1" />}}

When White moves first, White can outmaneuver Black and escort the pawn to promotion.

### The Technique

The key is for the White king to advance **in front of the pawn**, gaining opposition and pushing the Black king back.

1. **1. Ke4!** White takes the opposition. The kings are both on the e-file with one square between them, and it's Black's turn. This is the only first move that wins.
2. Black must give way. After **1...Kd6**, White goes around the other side with **2. Kf5**. After **1...Kf6**, White plays **2. Kd5**.
3. Keep the king in front of the pawn, and take the opposition again whenever you can. Don't hurry the pawn.
4. Once the White king reaches the 6th rank in front of the pawn, the pawn will promote. Black can't stop it.

**Key principle**: The king leads, the pawn follows. If the White king can reach the 6th rank in front of its pawn, the pawn promotes regardless of what Black does (except with a pawn on the a-file or h-file).

{{< drg/tip >}}
The phrase "king in front of the pawn on the 6th rank" is the golden rule of king-and-pawn endgames. Memorize it. If your king is on e6 and your pawn is on e5, your pawn will promote. If your king is *behind* the pawn, promotion is much harder or impossible.
{{< /drg/tip >}}

## Position 2: Black to Move — Black Draws

{{< drg/requirement number="5d2" />}}

When Black moves first from the same position, Black can hold a draw by maintaining opposition.

### The Technique

1. **1...Kd6!** Black takes the opposition. The kings are both on the d-file with one square between them, and it's White's turn. This is the only first move that draws. (Black can't play ...Ke5: that square is next to the White king, so the move is illegal.)
2. White must give way. If **2. Ke4**, Black plays **2...Ke6**. If White goes the other way with **2. Kc4**, Black plays **2...Kc6**. Black faces the White king each time.
3. If White pushes the pawn with **2. e4**, Black plays **2...Ke6** and stays in front of it. When the pawn comes to e5, stay in front of it again. If you have to step back, step **straight back**, so you can take the opposition when the White king comes forward.
4. The game ends when White gives up the pawn, or in stalemate. Either way, it's a draw.

**Key principle**: The defender draws by maintaining opposition. As long as the Black king stands directly in front of the White king when it is White's turn to move, White cannot make progress.

{{< drg/did-you-know >}}
This single concept — opposition in king-and-pawn endgames — has decided thousands of tournament games at every level, from beginners to world championship matches. Capablanca once said that understanding endgames like this one is more valuable than memorizing dozens of opening variations.
{{< /drg/did-you-know >}}

## Why It Works: Zugzwang in Action

Both positions demonstrate **zugzwang** — the compulsion to move that puts you at a disadvantage. In the starting position:

- When **White moves first**, White takes the opposition with 1. Ke4. Black has to step aside, and White's king gets in front of the pawn.
- When **Black moves first**, Black takes the opposition with 1...Kd6. White has to step aside or push the pawn too soon, and Black holds the draw.

The same position, the same pieces — but **who moves first** determines the result. This is what makes king-and-pawn endgames so fascinating.

{{< drg/image src="images/chess-opposition-both-ways.avif" alt="Two boards from requirement 5d. White moves first with 1. Ke4 and wins; Black moves first with 1...Kd6 and draws. In both, the kings face each other with one square between them" caption="After 1. Ke4, Black must give way, and White wins. After 1...Kd6, White must give way, and Black draws." >}}

## Practice

{{< drg/checklist title="King & Pawn Endgame Practice" subtitle="Drill these positions until they are automatic" >}}
- Set up the position and practice White winning (White moves first) at least three times.
- Set up the same position and practice Black drawing (Black moves first) at least three times.
- Try variations: with Black to move, what if Black does NOT take the opposition? Show that White wins.
- Practice with the pawn on different files (not just e3). The ideas are the same, except for a pawn on the a-file or h-file. There, a defending king that reaches the corner in front of the pawn draws.
{{< /drg/checklist >}}

{{< drg/external-link
    title="Lichess — Practice: Opposition"
    url="https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"
    description="Interactive exercises on opposition, the key idea in king-and-pawn endgames." >}}

One more endgame skill to go: solving direct-mate puzzles that test your ability to find forcing sequences.

{{< drg/next-page
    text="Now that you understand opposition"
    teaser="Sharpen your calculation skills by solving mate-in-X puzzles."
    url="/merit-badges/chess/guide/req5e/" >}}
