// Welcome!

//                                                  #    #
//                                             %%% ##   ##
//                                          %%%%% ###%🫀###
//                                         %%%%% ### %%% #
//                                       %%%%%% ### %%% ###
//                                        %%%% ## %% #######
//                                       %%%%% # %% #@#####
//                                     %%%%%% # % #########
//                                    %%%%% ##### #########
//                          ###        %% ####### #########
//                 %%% ############    ########### ########
//              %%%% ############################### #######
//            %%%%% ################################## ######
//          %%%%%% #################################### #C###
//         %%%🎃%% #####################################  ###
//         %%%%% #######################################
//        %%%%%% ############### Max   ##################
//     % %%%%%%% ############### Max   ##################
//      %%%%%%%%% ############## Max   ##################
//     %%%%%%%%%% ########################################
//  %%% %%%%%%%%   ###### ################################
//    %%%%%%%%      ###### #################### ##########
// % %%%🎃%%%%        ####### ########### ###### ##########
//  %%%%%%%%%         #######  ########### ###### ########
// %%%%%%%%%%          ##### ###  ######### ####### ######
//  %%%%%%%%%%          #### ##               ####### ####
//  %🎃%%%%%%%%%           ## #                  ##### ###
//   %%  %% % %%         # ##                      ## ###
//     %   %    %        # ###                      # ###
//                        # ###                     ## ###
//                        # ###                     ## ###
//                        # ####                   #### ##
//                       ### ###                  ##### ###
//                      ####  ###                 ####   ##
//                     #####   ###                 ##    ##
//                    #####    ####                      ###
//                     ##        ###                     ###
//                                ####                     ##
//                                 ####                    ###
//                                                         ####
//                                                          ##

// This is a template for your labs and final project. You'll be setting up a stable and making
// sure it runs smoothly.

// Please do not create a new file for each lab!
// Feel free to keep the headings (e.g.: "Variables"), but please delete any boilerplate
// comments. (Your own comments, where necessary, are acceptable.)

// NOTE: UNLESS SPECIFIED, VARIABLE NAMING IS UP TO YOU. THERE SHOULD BE NO HARD-CODED
// NUMBERS OR STRINGS WHERE VARIBALES WOULD BE PREFERRED.

// ------------------------- Seting up shop (Lab #1, Week 3) -------------------------//

let horseName = "Max";
let horseAge = 12;
let isHorseInside = true;
let horseNickname = "Lightning";
let monthlyBoardingFee = 230;
let monthsBoarded = 3;
let lateFee = monthlyBoardingFee * 1.2;

let visitorMessage =
    horseName + " is one of our horses. He is " + horseAge + " years old!";
let boardingFeeMessage =
    "It will cost " +
    monthlyBoardingFee * monthsBoarded +
    " to board " +
    horseName +
    " for " +
    monthsBoarded +
    " month(s).";
let lateMessage =
    "If the payment is late, the monthly fee will be " + lateFee + ".";

console.log(visitorMessage);
console.log(boardingFeeMessage);
console.log(lateMessage);

// ------------------------- First day (Lab #2, Week 4) -------------------------//

let horseOne = {
    name: "Max",
    nickname: "Lightning",
    age: 12,
    favouriteTreat: "Chips",
    monthlyRent: 200,
    isHorseInside: true,
    funFact: "can uderstand the owner very quickly",
};

let horseTwo = {
    name: "Micky",
    nickname: "Mars",
    age: 8,
    favouriteTreat: "Carrots",
    monthlyRent: 180,
    isHorseInside: true,
    funFact: "jumps very high",
};

let horseThree = {
    name: "Bruno",
    nickname: "Captain",
    age: 13,
    favouriteTreat: "Apple",
    monthlyRent: 220,
    isHorseInside: true,
    funFact: "eats a lot of apples",
};

let horseFour = {
    name: "Thor",
    nickname: "Boss",
    age: 15,
    favouriteTreat: "Pizza",
    monthlyRent: 185,
    isHorseInside: true,
    funFact: "runs very fast",
};

let horses = { horseOne: horseOne, horseTwo, horseThree, horseFour };

horses.horseOne.isHungry = true;
horses.horseTwo.isHungry = true;
horses.horseThree.isHungry = true;
horses.horseFour.isHungry = true;

console.log(horses);

console.log(
    horses.horseOne.name +
        "(" +
        horses.horseOne.nickname +
        ")" +
        " is " +
        horses.horseOne.age +
        " years old, and " +
        horses.horseOne.name +
        horses.horseOne.funFact +
        "."
);
console.log(
    horses.horseTwo.name +
        "(" +
        horses.horseTwo.nickname +
        ")" +
        " is " +
        horses.horseTwo.age +
        " years old, and " +
        horses.horseTwo.name +
        horses.horseTwo.funFact +
        "."
);

//------------------------- Growing our business (Lab #2, Week 6) -------------------------//

let totalStalls = 8;

function logAvailableStalls(stable, total) {
    let horseCount = Object.keys(horses).length;
    let available = totalStalls - horseCount;

    console.log("There are " + available + " stalls available.");
}

logAvailableStalls(horses, totalStalls);

function payLate(horse, rate = 1.2) {
    let amount = horse.monthlyRent * rate;
    console.log(horse.name + " owes $" + amount + " if the payment is late.");
}

payLate(horses.horseOne);
payLate(horses.horseTwo);

function getNickname(horse) {
    return horse.nickname;
}

let name1 = getNickname(horses.horseThree);
console.log(name1);

let name2 = getNickname(horses.horseFour);
console.log(name2);
