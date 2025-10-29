document.getElementById("theform").addEventListener('submit', submitfn);

function submitfn(e) {
    e.preventDefault();

    
    let salary = Number(document.querySelector("input[type='number']").value);

    
    let amounts = document.querySelectorAll(".amount1");
    let total = 0;
    amounts.forEach(a => {
        total += Number(a.value) || 0;
    });

    
    let remaining = salary - total;

    
    document.getElementById("mytotal").textContent = total.toFixed(2);
    document.getElementById("myrem").textContent = remaining.toFixed(2);
}

function add_more_fn() {
    let divi = document.createElement('div');
    divi.innerHTML = `
        <input type="text" class="exp1" placeholder="Your EXP">
        <input type="number" class="amount1" placeholder="Amount">
        <button type="button" onclick="remove_fn(this)">Remove</button>
    `;
    document.getElementById('parentdiv').appendChild(divi);
}

function remove_fn(mee) {
    mee.parentElement.remove();
}
