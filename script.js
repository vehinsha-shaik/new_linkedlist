const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function handleAddition() {
    const val1 = document.getElementById("num1").value;
    const val2 = document.getElementById("num2").value;
    const container = document.getElementById("visual-track");
    const status = document.getElementById("status");

    if (!val1 || !val2) {
        status.textContent = "Oops! Please enter both numbers! 🔢";
        return;
    }

    container.innerHTML = "";
    // Reversing ensures we add from the units place (standard for linked lists)
    let l1 = val1.split('').map(Number).reverse();
    let l2 = val2.split('').map(Number).reverse();
    
    let i = 0;
    let carry = 0;

    // Fixed the typo: l2.length instead of 12.length
    while (i < l1.length || i < l2.length || carry > 0) {
        const d1 = l1[i] || 0;
        const d2 = l2[i] || 0;
        const sum = d1 + d2 + carry;
        
        carry = Math.floor(sum / 10);
        const digit = sum % 10;

        const node = document.createElement("div");
        node.className = "node";
        // Backticks allow the ${digit} variable to show the actual number
        node.innerHTML = `<span>${digit}</span>`;

        if (carry > 0) {
            node.style.borderColor = "#fbc02d"; // Yellow border for carry nodes
        }

        container.appendChild(node);
        
        // Backticks fix for the status text
        status.textContent = `Processing: ${d1} + ${d2} ... Result: ${digit} (Carry: ${carry})`;
        
        await sleep(1000); 
        i++;
    }
    status.textContent = "Addition Complete! Result shown from Units to Millions. 🎉";
}