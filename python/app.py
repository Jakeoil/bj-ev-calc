####
# This module contains utilities and wrapper functions for dealing with 
# best_move.perfect_mover_cache

from utils import DECK
import json
import best_move
from best_move import perfect_mover_cache

# Test routine to ensure that python is functioning
def evaluate_hand(cards):
    # your real logic here
    return sum(cards)

####
# Routine called by js function to pass data when calculate is pressed from the web page
# data is a converted js object. A dict with entries "a" through "v"
def perfect_mover_wrapper(data):
    print("Successful call with ", data)

    # data.u: dealer card single AT character, 
    dealer_card = data["u"]
    print("dealer_card: ",dealer_card)
    dealers_up_card = 11 if dealer_card == "A" else 10 if dealer_card == "T" else int(dealer_card)
    print("dealers_up_card: ",dealers_up_card)
    
    # v: player. string representing player cards in 2356789TA 
    cards = data["v"]
    print("cards", cards)

    # map each char to its integer value
    player_cards = list(
       map(lambda c: 11 if c == "A" else 10 if c == "T" else int(c), list(cards))
    )
    print("player_cards", player_cards)

    # data:k: shoetype --now check before 0 or after 1 (k)
    # perfect_mover_cache removes dealer and player cards given to it.
    # it is expecting the deck before
    # so if shoe type is after, the dealer and player cards will be added.
    shoetype = data["k"]

    # data.a..j counts of each rank 2..11 (11 = Ace)
    keys  = list("abcdefghij")
    ranks = [2,3,4,5,6,7,8,9,10,11]
    counts = []
    deck = []

    # Before unpacking the deck,     
    # add cards if shoe type is after (1)
    if shoetype == 1:
        #
        keys[dealers_up_card] += 1
        for card in player_cards:
            keys[card] += 1

    # Perfect mover wants a sorted deck    
    for k, rank in zip(keys, ranks):
        if k in data:                         # key present
            count = int(float(data[k]))       # coerce "1.5" → 1 if it slipped in
            if count > 0:                     # only add if positive
                deck.extend([rank] * count)
                counts.extend([count])
            else:
                counts.extend([0])
        else:
            counts.extend([0])

    shoe = deck  
    deck = tuple(deck)  # make immutable if you prefer a tuple

    print(deck[:40])    # first 40 cards
    print(len(deck))    # total cards    

    # l: bjpays 1.5 1.4 1.2 1.0 3-2 7-5 6-5 5-5
    # perfect_mover does not have this option.

    # m: peek,  1=peek
    peek = data["m"]
    print ("peek", peek);
    peek_for_bj = peek == "1";
    print ("peek_for_bj", peek_for_bj);
    dealer_peeks_for_blackjack = peek_for_bj

    # n: hitsoft17, 0=stands 1=hits*
    hitsoft17 = data["n"]
    print ("hitsoft17",hitsoft17)
    stand_soft_17 = hitsoft17 == 0;


    # o: dbl,   0*,1,2
    # any_two_card, 9,10,11, 10,11
    # no doubles options

    # p: splitX,0,1,2,3*
    #    splits=0
    splits = data["p"];
    print("splits", splits)
    splits_py = int(splits);
    print("splits_py", splits_py)
    # q: splitA,0,1*,2,3
    # unsupported

    # r: hsa,   0*,1. Hit split aces?
    hsa = data["r"]
    print ("hsa", hsa);
    

    # s: das,   0,1*
    das = data["s"]
    print ("das", das)
    das_allowed = das == "1";
    # t: surr,  0,1*,2
    surrender_allowed=True;


    
    all_profits = best_move.perfect_mover_cache(
        player_cards,
        dealers_up_card,
        cards_not_seen=shoe,
        max_splits=splits_py,
        dealer_peeks_for_blackjack=dealer_peeks_for_blackjack,
        das=das_allowed,
        dealer_stands_soft_17=stand_soft_17,
        return_all_profits=True,
        print_profits=True)
    
    # Build a table
    table = {}
    actions = ["Stand", "Hit", "Double", "Split", "Surrender", "Insurance"]
    for action, profit in zip(actions, all_profits):
        if (profit > -100):
            table[action] = profit
            table[f"Has{action}"] = True
    print ("table: ",table);

    #table = {"HasSurrender":True, "Surrender":3.141, "HasStand":True,"Stand": -.432 }
    return table

def perfect_mover_wrapper_shit(json_text):
    # k: shoetype --now check before 0 or after 1 (k)
    shoetype = data["k"]
    # The target routine defaults to taking the cards out of the deck: 0.
    # If shoetype is 1, we have to add the

    # l: bjpays 1.5 1.4 1.2 1.0 3-2 7-5 6-5 5-5
    # m: peek,  1=peek
    peek_for_bj = True
    # n: hitsoft17, 0=stands 1=hits*
    # o: dbl,   0*,1,2
    # p: splitX,0,1,2,3*

    splits=0
    # q: splitA,0,1*,2,3
    # r: hsa,   0*,1
    stand_soft_17 = True
    # s: das,   0,1*
    das_allowed = True
    # t: surr,  0,1*,2
    surrender_allowed=True;
    peek = True

def best_moves(cards, dealer_card, decks):
    player_cards = tuple(
        map(
            lambda card: int(card.replace("A", "11")), 
            cards.split(",")))
    dealer_up_card = int(dealer_card.replace("A", "11"))
    decks_number = decks
    shoe = DECK * decks

    print(dealer_up_card, player_cards)
    a = best_move.perfect_mover_cache(
        player_cards,
        dealer_up_card,
        cards_not_seen=shoe,
        return_all_profits=True,
        print_profits=True)
    print(a)

    
if __name__ == "__main__":
    best_moves("9,4","10",1)   
    print ("woo hoo")
    perfect_mover_wrapper('{"a":32}')

