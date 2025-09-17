var Busy = false;
var DealerCard = "";
var PlayerHand = "";
var PlayerBust = false;
var Points = {
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    T: 10,
    A: 11,
};

function PrefillShoe() {
    var mnu = document.getElementById("decks");
    var num = parseInt(mnu.options[mnu.selectedIndex].value);
    var ten = (num * 16).toString();
    var oth = (num * 4).toString();

    document.getElementById("qty2").value = oth;
    document.getElementById("qty3").value = oth;
    document.getElementById("qty4").value = oth;
    document.getElementById("qty5").value = oth;
    document.getElementById("qty6").value = oth;
    document.getElementById("qty7").value = oth;
    document.getElementById("qty8").value = oth;
    document.getElementById("qty9").value = oth;
    document.getElementById("qtyT").value = ten;
    document.getElementById("qtyA").value = oth;

    ClearOutput();
}

function Calculate() {
    if (Busy) {
        return;
    }

    var qty2 = document.getElementById("qty2").value;
    var qty3 = document.getElementById("qty3").value;
    var qty4 = document.getElementById("qty4").value;
    var qty5 = document.getElementById("qty5").value;
    var qty6 = document.getElementById("qty6").value;
    var qty7 = document.getElementById("qty7").value;
    var qty8 = document.getElementById("qty8").value;
    var qty9 = document.getElementById("qty9").value;
    var qtyT = document.getElementById("qtyT").value;
    var qtyA = document.getElementById("qtyA").value;
    var shoetype = document.getElementById("shoetype").value;
    var bjpays =
        document.getElementById("bjpays").options[
            document.getElementById("bjpays").selectedIndex
        ].value;
    var peek =
        document.getElementById("peek").options[
            document.getElementById("peek").selectedIndex
        ].value;
    var hitsoft17 =
        document.getElementById("hitsoft17").options[
            document.getElementById("hitsoft17").selectedIndex
        ].value;
    var dbl =
        document.getElementById("dbl").options[
            document.getElementById("dbl").selectedIndex
        ].value;
    var splitX =
        document.getElementById("splitX").options[
            document.getElementById("splitX").selectedIndex
        ].value;
    var splitA =
        document.getElementById("splitA").options[
            document.getElementById("splitA").selectedIndex
        ].value;
    var hsa =
        document.getElementById("hsa").options[
            document.getElementById("hsa").selectedIndex
        ].value;
    var das =
        document.getElementById("das").options[
            document.getElementById("das").selectedIndex
        ].value;
    var surr =
        document.getElementById("surr").options[
            document.getElementById("surr").selectedIndex
        ].value;
    var dealer = DealerCard.replace(/[JQK]/g, "T");
    var player = PlayerHand.replace(/[JQK]/g, "T");

    var rx_qty = /^\d{1,3}$/;
    var rx_shoetype = /^[01]$/;
    var rx_bjpays = /^(1\.5|1\.4|1\.2|1)$/;
    var rx_peek = /^[01]$/;
    var rx_hitsoft17 = /^[01]$/;
    var rx_dbl = /^[012]$/;
    var rx_split = /^[0123]$/;
    var rx_hsa = /^[01]$/;
    var rx_das = /^[01]$/;
    var rx_surr = /^[012]$/;
    var rx_dealer = /^[23456789TA]$/;
    var rx_player = /^[23456789TA]{2,21}$/;

    if (!rx_qty.test(qty2)) {
        DoError("qty2", "Please enter a valid quantity of 2s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty3)) {
        DoError("qty3", "Please enter a valid quantity of 3s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty4)) {
        DoError("qty4", "Please enter a valid quantity of 4s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty5)) {
        DoError("qty5", "Please enter a valid quantity of 5s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty6)) {
        DoError("qty6", "Please enter a valid quantity of 6s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty7)) {
        DoError("qty7", "Please enter a valid quantity of 7s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty8)) {
        DoError("qty8", "Please enter a valid quantity of 8s in the shoe.");
        return;
    }
    if (!rx_qty.test(qty9)) {
        DoError("qty9", "Please enter a valid quantity of 9s in the shoe.");
        return;
    }
    if (!rx_qty.test(qtyT)) {
        DoError(
            "qtyT",
            "Please enter a valid quantity of 10-point cards in the shoe."
        );
        return;
    }
    if (!rx_qty.test(qtyA)) {
        DoError("qtyA", "Please enter a valid quantity of Aces in the shoe.");
        return;
    }

    if (parseInt(qty2) > 32) {
        DoError(
            "qty2",
            "Please enter a quantity of 2s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty3) > 32) {
        DoError(
            "qty3",
            "Please enter a quantity of 3s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty4) > 32) {
        DoError(
            "qty4",
            "Please enter a quantity of 4s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty5) > 32) {
        DoError(
            "qty5",
            "Please enter a quantity of 5s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty6) > 32) {
        DoError(
            "qty6",
            "Please enter a quantity of 6s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty7) > 32) {
        DoError(
            "qty7",
            "Please enter a quantity of 7s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty8) > 32) {
        DoError(
            "qty8",
            "Please enter a quantity of 8s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qty9) > 32) {
        DoError(
            "qty9",
            "Please enter a quantity of 9s in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }
    if (parseInt(qtyT) > 128) {
        DoError(
            "qtyT",
            "Please enter a quantity of 10-point cards in the shoe ranging from 0 to 128 inclusive."
        );
        return;
    }
    if (parseInt(qtyA) > 32) {
        DoError(
            "qtyA",
            "Please enter a quantity of Aces in the shoe ranging from 0 to 32 inclusive."
        );
        return;
    }

    if (!rx_shoetype.test(shoetype)) {
        DoError(
            "shoetype",
            "Please select whether the shoe composition applied before or after the cards were dealt."
        );
        return;
    }
    if (!rx_bjpays.test(bjpays)) {
        DoError(
            "bjpays",
            "Please select how much a winning player blackjack pays."
        );
        return;
    }
    if (!rx_peek.test(peek)) {
        DoError(
            "peek",
            "Please select whether or not the dealer peeks for blackjack."
        );
        return;
    }
    if (!rx_hitsoft17.test(hitsoft17)) {
        DoError(
            "hitsoft17",
            "Please select whether the dealer hits or stands on soft 17."
        );
        return;
    }
    if (!rx_dbl.test(dbl)) {
        DoError("dbl", "Please select when doubling down is permitted.");
        return;
    }
    if (!rx_split.test(splitX)) {
        DoError(
            "splitX",
            "Please select how many times 2s through 10s may be split."
        );
        return;
    }
    if (!rx_split.test(splitA)) {
        DoError("splitA", "Please select how many times aces may be split.");
        return;
    }
    if (!rx_hsa.test(hsa)) {
        DoError(
            "hsa",
            "Please select whether drawing to split aces is permitted."
        );
        return;
    }
    if (!rx_das.test(das)) {
        DoError(
            "das",
            "Please select whether doubling down after splitting is permitted."
        );
        return;
    }
    if (!rx_surr.test(surr)) {
        DoError("surr", "Please select whether surrendering is permitted.");
        return;
    }
    if (!rx_dealer.test(dealer)) {
        DoError("", "Please select the dealer's upcard.");
        return;
    }
    if (!rx_player.test(player)) {
        DoError("", "Please enter at least two cards in the player hand.");
        return;
    }

    var num = 1;
    var den = 1;
    var len = player.length;

    if (parseFloat(bjpays) == 1.5) {
        num = 3;
        den = 2;
    } else if (parseFloat(bjpays) == 1.4) {
        num = 7;
        den = 5;
    } else if (parseFloat(bjpays) == 1.2) {
        num = 6;
        den = 5;
    }

    var params = {
        a: qty2,
        b: qty3,
        c: qty4,
        d: qty5,
        e: qty6,
        f: qty7,
        g: qty8,
        h: qty9,
        i: qtyT,
        j: qtyA,
        k: shoetype,
        l: bjpays,
        m: peek,
        n: hitsoft17,
        o: dbl,
        p: splitX,
        q: splitA,
        r: hsa,
        s: das,
        t: surr,
        u: dealer,
        v: player,
    };

    console.log(JSON.stringify(params));

    ClearOutput();

    Busy = true;

    document.getElementById("busy").style.display = "block";
    document.getElementById("btn_calc").style.display = "none";
    document.getElementById("btn_clear").style.display = "none";
    console.log(
        JSON.stringify({
            async: true,
            data: params,
            dataType: "json",
            error: AjaxError,
            success: FinishCalc,
            timeout: 30000,
            type: "GET",
        })
    );
    submitCalc({
        async: true,
        data: params,
        dataType: "json",
        error: AjaxError,
        success: FinishCalc,
        timeout: 30000,
        type: "GET",
    });
    console.log("finished submitCalc");
    /*
    $.ajax
    (
        "/calculators-js/blackjack/calculate/",
        {
            async       : true,
            data        : params,
            dataType    : "json",
            error       : AjaxError,
            success     : FinishCalc,
            timeout     : 30000,
            type        : "GET"
        }
    );
    */
}

function ClearOutput() {
    document.getElementById("output").innerHTML = "";
}

function AjaxError(jqXHR, textStatus, errorThrown) {
    console.log("AjaxError entered with ", jqXHR);
    Busy = false;
    document.getElementById("busy").style.display = "none";
    document.getElementById("output").innerHTML =
        "<table><tr><td>Error</td></tr></table>";
    document.getElementById("btn_calc").style.display = "block";
    document.getElementById("btn_clear").style.display = "block";
}

function FinishCalc(data, textStatus, jqXHR) {
    console.log(
        "FinishCalc entered with ",
        data.toJs({ dict_converter: Object.fromEntries })
    );
    d = data;
    data = data.toJs({ dict_converter: Object.fromEntries });
    console.log("pyproxy to string", data.toString());
    x = data.toString();
    //console.log(x.Surrender);
    console.log(JSON.stringify(x));
    //console.log("parsed string", JSON.parse(data.toString()));
    Busy = false;
    document.getElementById("busy").style.display = "none";
    document.getElementById("btn_calc").style.display = "block";
    document.getElementById("btn_clear").style.display = "block";

    if (data.Error) {
        document.getElementById("output").innerHTML =
            "<table><tr><td>Error</td></tr></table>";
        return;
    }

    var h = [];
    var bestv = -10;
    var bestp = "";
    var cls = false;
    var val = 0;

    h.push("<table>");

    if (data.HasSurrender && data.Surrender > bestv) {
        bestv = data.Surrender;
        bestp = "R";
    }
    if (data.HasStand && data.Stand > bestv) {
        bestv = data.Stand;
        bestp = "S";
    }
    if (data.HasHit && data.Hit > bestv) {
        bestv = data.Hit;
        bestp = "H";
    }
    if (data.HasDouble && data.Double > bestv) {
        bestv = data.Double;
        bestp = "D";
    }
    if (data.HasSplit && data.Split > bestv) {
        bestv = data.Split;
        bestp = "P";
    }

    if (data.HasInsurance) {
        val = data.Insurance;
        cls = "";
        if (val > 0) {
            cls += " best";
        }
        h.push('<tr><td class="l');
        h.push(cls);
        h.push('">Insurance</td>   <td class="r');
        h.push(cls);
        h.push('">');
        if (val > 0) {
            h.push("+");
        }
        h.push(val.toFixed(6));
        h.push("</td></tr>");
    }
    if (data.HasSurrender) {
        val = data.Surrender;
        cls = "";
        if (bestp == "R") {
            cls += " best";
        }
        h.push('<tr><td class="l');
        h.push(cls);
        h.push('">Surrender</td>   <td class="r');
        h.push(cls);
        h.push('">');
        if (val > 0) {
            h.push("+");
        }
        h.push(val.toFixed(6));
        h.push("</td></tr>");
    }
    if (data.HasStand) {
        val = data.Stand;
        cls = "";
        if (bestp == "S") {
            cls += " best";
        }
        h.push('<tr><td class="l');
        h.push(cls);
        h.push('">Stand</td>       <td class="r');
        h.push(cls);
        h.push('">');
        if (val > 0) {
            h.push("+");
        }
        h.push(val.toFixed(6));
        h.push("</td></tr>");
    }
    if (data.HasHit) {
        val = data.Hit;
        cls = "";
        if (bestp == "H") {
            cls += " best";
        }
        h.push('<tr><td class="l');
        h.push(cls);
        h.push('">Hit</td>         <td class="r');
        h.push(cls);
        h.push('">');
        if (val > 0) {
            h.push("+");
        }
        h.push(val.toFixed(6));
        h.push("</td></tr>");
    }
    if (data.HasDouble) {
        val = data.Double;
        cls = "";
        if (bestp == "D") {
            cls += " best";
        }
        h.push('<tr><td class="l');
        h.push(cls);
        h.push('">Double</td>      <td class="r');
        h.push(cls);
        h.push('">');
        if (val > 0) {
            h.push("+");
        }
        h.push(val.toFixed(6));
        h.push("</td></tr>");
    }
    if (data.HasSplit) {
        val = data.Split;
        cls = "";
        if (bestp == "P") {
            cls += " best";
        }
        h.push('<tr><td class="l');
        h.push(cls);
        h.push('">Split</td>       <td class="r');
        h.push(cls);
        h.push('">');
        if (val > 0) {
            h.push("+");
        }
        h.push(val.toFixed(6));
        h.push("</td></tr>");
    }

    h.push("</table>");

    document.getElementById("output").innerHTML = h.join("");
}

function DoError(id, msg) {
    alert(msg);

    if (id.length == 0) {
        return;
    }

    var obj = document.getElementById(id);

    obj.focus();
    obj.select();
}

function SetDealerCard(c) {
    DealerCard = c;
    UpdateDealer();
}

function ClearDealerCard() {
    DealerCard = "";
    UpdateDealer();
}

function AddPlayerCard(c) {
    if (PlayerBust) {
        return;
    }

    PlayerHand += c;
    UpdatePlayer();
}

function ClearPlayerHand() {
    PlayerHand = "";
    UpdatePlayer();
}

function UpdateDealer() {
    if (DealerCard.length == 1) {
        document.getElementById("dealercard1").className =
            "card rank" + DealerCard;
    } else {
        document.getElementById("dealercard1").className = "card back";
    }

    var peek =
        parseInt(
            document.getElementById("peek").options[
                document.getElementById("peek").selectedIndex
            ].value
        ) == 1;

    document.getElementById("dealercard2").style.display = peek
        ? "block"
        : "none";

    ClearOutput();
}

function RemovePlayerCard(p) {
    var n = PlayerHand;

    if (p == 0) {
        n = n.substr(1);
    } else if (p == n.length - 1) {
        n = n.substr(0, n.length - 1);
    } else {
        n = n.substr(0, p) + n.substr(p + 1);
    }

    PlayerHand = n;

    UpdatePlayer();
}

function UpdatePlayer() {
    var h = [];
    var cds = PlayerHand.length;
    var sum = 0;
    var ace = 0;
    var dsc = "&nbsp;";
    var px = 0;
    var py = 0;

    ClearOutput();

    for (var x = 0; x < cds; x++) {
        var r = PlayerHand.substr(x, 1);

        h.push(
            '<div class="card rank' +
                r +
                '" onclick="RemovePlayerCard(' +
                x +
                ');" style="left:' +
                px +
                "px;top:" +
                py +
                'px;"></div> '
        );

        px += 23;
        py -= 7;

        switch (r) {
            case "2":
                sum += 2;
                break;
            case "3":
                sum += 3;
                break;
            case "4":
                sum += 4;
                break;
            case "5":
                sum += 5;
                break;
            case "6":
                sum += 6;
                break;
            case "7":
                sum += 7;
                break;
            case "8":
                sum += 8;
                break;
            case "9":
                sum += 9;
                break;
            case "T":
                sum += 10;
                break;
            case "J":
                sum += 10;
                break;
            case "Q":
                sum += 10;
                break;
            case "K":
                sum += 10;
                break;
            case "A":
                sum += 11;
                ace++;
                break;
        }
    }

    while (ace > 0 && sum > 21) {
        sum -= 10;
        ace--;
    }

    PlayerBust = false;

    if (sum > 0) {
        if (ace && cds == 2 && sum == 21) {
            dsc = "Blackjack";
        } else if (sum > 21) {
            dsc = "Busted";
            PlayerBust = true;
        } else if (
            cds == 2 &&
            PlayerHand.substr(0, 1) == PlayerHand.substr(1, 1)
        ) {
            var c = PlayerHand.substr(0, 1);

            switch (c) {
                case "2":
                    dsc = "Pair of 2s";
                    break;
                case "3":
                    dsc = "Pair of 3s";
                    break;
                case "4":
                    dsc = "Pair of 4s";
                    break;
                case "5":
                    dsc = "Pair of 5s";
                    break;
                case "6":
                    dsc = "Pair of 6s";
                    break;
                case "7":
                    dsc = "Pair of 7s";
                    break;
                case "8":
                    dsc = "Pair of 8s";
                    break;
                case "9":
                    dsc = "Pair of 9s";
                    break;
                case "T":
                    dsc = "Pair of Tens";
                    break;
                case "J":
                    dsc = "Pair of Jacks";
                    break;
                case "Q":
                    dsc = "Pair of Queens";
                    break;
                case "K":
                    dsc = "Pair of Kings";
                    break;
                case "A":
                    dsc = "Pair of Aces";
                    break;
            }
        } else if (ace) {
            dsc = "Soft " + sum;
        } else {
            dsc = "Hard " + sum;
        }
    }

    document.getElementById("playerhand").innerHTML = h.join("");
    document.getElementById("playerdesc").innerHTML = dsc;
}

function Reset() {
    DealerCard = "";
    PlayerHand = "";

    UpdateDealer();
    UpdatePlayer();
    ClearOutput();
}
