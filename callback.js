function settleLife (name, isBCS, marriage){
    if(isBCS){
        marriage(name);
    };
};

function boloKobul (patro){
    console.log('kobul', patro);
};

settleLife('Tomal', true, boloKobul);