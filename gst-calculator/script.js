function calculateGST() {
    const amount = parseFloat(document.getElementById('amount').value);
    const gstRate = parseFloat(document.getElementById('gstRate').value);

    if (isNaN(amount) || isNaN(gstRate) || amount < 0 || gstRate < 0) {
        alert('Please enter valid positive numbers');
        return;
    }

    const gstAmount = (amount * gstRate) / 100;
    const totalAmount = amount + gstAmount;

    document.getElementById('result').innerHTML = `
        <p>Original Amount: ₹${amount.toFixed(2)}</p>
        <p>GST Amount: ₹${gstAmount.toFixed(2)}</p>
        <p>Total Amount: ₹${totalAmount.toFixed(2)}</p>
    `;
    document.getElementById('result').style.display = 'block';
}