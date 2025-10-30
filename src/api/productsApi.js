// productsApi.js
// Single place to fetch product data.
// Using fakestoreapi.com as requested; fallback to local sample if fetch fails.

const BASE_URL = 'https://fakestoreapi.com'

export async function fetchProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`)
    if (!res.ok) throw new Error('Failed to fetch')
    const data = await res.json()
    // return array of products
    return data
  } catch (err) {
    // Fallback small static dataset if network fails
    console.error('fetchProducts error:', err)
    return [
      {
        id: 999,
        title: 'Fallback Product — Cotton Shirt',
        price: 29.99,
        description: 'Fallback description. Add API support or try again.',
        category: 'clothing',
        image: '/src/assets/placeholder-product-image-seo.jpg',
        rating: { rate: 4.1, count: 12 }
      }
    ]
  }
}
