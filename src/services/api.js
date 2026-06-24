const API_URL = 'http://localhost:3000'

export async function fetchIngredientes() {
  const req = await fetch(`${API_URL}/ingredientes`)
  return await req.json()
}

export async function fetchPizzas() {
  const req = await fetch(`${API_URL}/pizzas`)
  return await req.json()
}

export async function fetchStatus() {
  const req = await fetch(`${API_URL}/status`)
  return await req.json()
}

export async function createPizza(pizza) {
  const req = await fetch(`${API_URL}/pizzas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pizza)
  })
  return await req.json()
}

export async function updatePizzaStatus(id, statusText) {
  const req = await fetch(`${API_URL}/pizzas/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: statusText })
  })
  return await req.json()
}

export async function deletePizzaApi(id) {
  await fetch(`${API_URL}/pizzas/${id}`, {
    method: "DELETE"
  })
}
