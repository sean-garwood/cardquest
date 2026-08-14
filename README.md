---
title: Cardquest README
description: Overview of the CardQuest card game.
date: August 14, 2026
---
# Cardquest

Head-to-head roguelike card game in which players attack a shared board of
monsters with the objective of being the first to obtain 10 XP.

## Gameplay

### Object of Game

The first player to obtain 10 XP is the winner.

XP is obtained by "killing" monsters. A monster is killed when its hp reaches
zero. The player who killed it gains the monster, placing it to the monster
collection area (points pile).

(head on a pike?)

### Initial game state

Each player starts with a wooden sword in their weapon slot and a wooden shield
in their defense slot. These provide +2 attack damage and +2 attack defense.

The monsters are arrayed by tiers.

#### community pile

The community pile holds all non-enemy cards except wooden swords and wooden
shields.


### Game Phases

There are four phases, occurring in this order:

1. [draw](#draw-phase)
1. [play](#play-phase)
1. [attack](#attack-phase)
1. [cleanup](#cleanup-phase)


#### draw phase
Players may either:
- draw three cards from the community pile (TODO: define--face down stack of
  non-enemy cards)
- take the top card of the discard pile (TODO: define--face-up stack of
  non-enemy cards) and the top card of the community pile.

#### play phase
##### equipment check
Player starts with one available upgrade token per turn. Playing an equipment
card costs one upgrade token. In order to play an equipment card, the equipment
that is to be played must go into the corresponding equipment slot holding the
tier below it:

wooden sword/shield => silver sword/shield
silver sword/shield => golden sword/shield
golden sword/shield => crystal sword/shield

in other words: to play a silver sword, the wooden sword must be equipped. Then,
the player may play the silver sword by placing it on top of the wooden sword.
##### item card check
item cards must be played to an empty item slot; they cannot go from a player's
"hand" directly to the play area.
During the play phase, a player may at any time play an item from their item
slot if it would be legal to do so.
May choose to store item in the item slot.

in order to play item cards, a check must be passed

play item if and only if:
- the item slot is empty, or
- the item in the item slot is
playable at the instant at which the item would be added to the item slot.

Example of unplayable items:

- requires gold sword to play, player only has wooden: UNPLAYABLE/FAIL

The item slot may hold zero or one items.
#### attack phase
#### cleanup phase

### Damage (dmg)

Two types of dmg can be dealt:
- attack: dealt by attacking with sword
- spell: not affected by enemy defense






## Cards

### Card Types

- Playable cards:
    - item
    - one-shot spell
    - equipment
- Enemies

#### Enemy cards
Only one player may deal damage to any given enemy. once a player deals damage
to an enemy e, they may not target any other enemies until e is dead.

##### Enemy card attributes

- hp: dmg required to kill
- def: adjusts attack damage: dmg_taken = net_dmg_given - def
- attack: attack dmg dealt to player after surviving an attack.
- effect?: varies; read text.
- xp: how much XP a player gains for defeating a monster.

## Layout

### Enemy Layout

- Tiers/rows: 0, 1, 2, 3
    - Weakest to strongest (tier 0=weakest)
    - can only attack a tier t if at least one empty monster slot  exists in
      tier t-1

|tier|slots|
|----|-----|
|0|3|
|1|3|
|2|2|
|3|3|
|4|2|

### Areas

- Play
- (3) slots
    - (1) item slot: holds 0-1 [items](#item-cards)
    - (1) sword
    - (1) shield
