import best_move
from utils import DECK

# app.py
def evaluate_hand(cards):
    # your real logic here
    return sum(cards)

def convert_hand(frontend_data):
    print (frontend_data)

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

