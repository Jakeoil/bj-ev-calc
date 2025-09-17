from utils import DECK
import json
import best_move
from best_move import perfect_mover_cache

# app.py
def evaluate_hand(cards):
    # your real logic here
    return sum(cards)

def perfect_mover_wrapper(data):
    print("Successful call with ", data)

    # data.u: dealer card single AT character, A
    dealer_card = data["u"]
    print("dealer_card: ",dealer_card)
    dealers_up_card = 11 if dealer_card == "A" else 10 if dealer_card == "T" else int(dealer_card)
    print("dealers_up_card: ",dealers_up_card)
    # v: player. 45,
    cards = data["v"]
    print("cards", cards)

    # map each char to its integer value
    player_cards = list(
       map(lambda c: 11 if c == "A" else 10 if c == "T" else int(c), list(cards))
    )
    print("player_cards", player_cards)
    # data:k: shoetype --now check before 0 or after 1 (k)
    # perfect_mover removes dealer and player cards always.
    # so if shoe type is after, add these cards.
    shoetype = data["k"]


    # data.a..j counts of each rank 2..11 (11 = Ace)
    keys  = list("abcdefghij")
    ranks = [2,3,4,5,6,7,8,9,10,11]
    counts = []
    deck = []
    
    # add cards if shoe type is after (1)
    if shoetype == 1:
        #
        keys[dealers_up_card] += 1
        for card in player_cards:
            keys[card] += 1
        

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

    print(deck[:])    # first 40 cards
    print(len(deck))    # total cards    
    
    all_profits = best_move.perfect_mover_cache(
        player_cards,
        dealers_up_card,
        cards_not_seen=shoe,
        return_all_profits=True,
        print_profits=True)
    print("all_profits:",all_profits)
    for value in all_profits:
        print("value",value);
    
    # Build a table
    table = {}
    actions = ["Stand", "Hit", "Double", "Split", "Surrender", "Insurance"]
    for action, profit in zip(actions, all_profits):
        if (profit > -100):
            table[action] = profit
            table[f"Has{action}"] = True
    print ("table: ",table);
    '''
    parts = profits_string.replace("Profits:", "").split(",")
    table = {}
    for part in parts:
        key, val = part.strip().split(":")
        key, val = key.strip(), float(val.strip())
        if val != -1000.0:
            table[f"Has{key}"] = True
            table[key] = val

    print(table)
    '''


    #table = {"HasSurrender":True, "Surrender":3.141, "HasStand":True,"Stand": -.432 }
    return table

def perfect_mover_wrapper_shit(json_text):
    #json_text = '{"a":"32","b":"32","c":"32","d":"32","e":"32","f":"32","g":"32","h":"32","i":"128","j":"32","k":"0","l":"1.5","m":"1","n":"1","o":"0","p":"3","q":"1","r":"0","s":"1","t":"1","u":"2","v":"45"}'
    print(json_text)
    data = json.loads(json_text)

    # u: dealer, A
    dealer_card = ""
    dealers_up_card = 11
    # v: player. 45
    cards = ""
    player_cards = []
    # u: dealer, A
    dealer_card = ""
    dealers_up_card = 11
    # v: player. 45
    cards = ""
    player_cards = []
    # ------
    # a..j correspond to ranks 2..11 (11 = Ace)
    keys  = list("abcdefghij")
    ranks = [2,3,4,5,6,7,8,9,10,11]
    counts = []

    deck = []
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

    print(deck[:4000])    # first 40 cards
    print(len(deck))    # total cards    
    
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
    # u: dealer, A
    dealer_card = ""
    dealers_up_card = 11
    # v: player. 45
    cards = ""
    player_cards = []
    best_profit, max_action, insurance_return = perfect_mover_cache(
        player_cards, 
        dealers_up_card, 
        shoe, 
        True,
        True, 
        surrender_allowed, 
        splits,
        dealer_peeks_for_blackjack=peek_for_bj, 
        das=das_allowed,
        dealer_stands_soft_17=stand_soft_17, 
        print_profits=True,
        plot_profits=True)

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

