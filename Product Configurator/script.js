const basePrice = 3000

function calculateTotal() {
    const radios = Array.from(document.querySelectorAll('input[type="radio"]'))
    const groupNames = [...new Set(radios.map(r => r.name))]

    let extra = 0

    groupNames.forEach(name => {
        const checked = document.querySelector(`input[name="${name}"]:checked`)
        const val = checked ? Number(checked.value) : 0
        extra += isNaN(val) ? 0 : val
    })

    const total = basePrice + extra

    document.getElementById('total-price').textContent = total
}

document.querySelectorAll('input[type="radio"]').forEach(r => {
    r.addEventListener('change', calculateTotal)
})

calculateTotal()
