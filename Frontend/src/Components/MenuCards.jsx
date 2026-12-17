import React from 'react'

const MenuCards = ({ category, setCategory }) => {

  const menu = [
    {
      id: 1,
      name: "Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    },
    {
      id: 2,
      name: "Pizza",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002"
    },
    {
      id: 3,
      name: "Biryani",
      image: "https://images.unsplash.com/photo-1697155406055-2db32d47ca07"
    },
    {
      id: 4,
      name: "Pasta",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601"
    },
    {
      id: 5,
      name: "Momos",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
    },
    {
    id: 6,
    name: "Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    name: "Idli",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 9,
    name: "Pani Puri",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 10,
    name: "Pav Bhaji",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 11,
    name: "Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 12,
    name: "Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 13,
    name: "Ice Cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 14,
    name: "Cold Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 15,
    name: "Chocolate Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 16,
    name: "Salad",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80"
  }

    // बाकी तुझे menu items इथे तसेच ठेव
  ]

  return (
    <div className='mt-7'>

      <h3 className='text-2xl font-bold text-cyan-600'>
        Explore our menu
      </h3>

      <p className='mt-5 font-semibold'>
        “Enjoy delicious, freshly prepared food made with quality
        ingredients. From tasty burgers and pizzas to refreshing
        beverages and desserts, we have something for everyone.”
      </p>

      <div className='flex flex-row gap-10 overflow-x-auto'>

        {menu.map((item) => (

          <div
            key={item.id}
            onClick={() =>
              setCategory(category === item.name ? "All" : item.name)
            }
            className='cursor-pointer'
          >

            <img
              className={`h-15 w-15 mt-5 ml-6 rounded-full object-cover ${
                category === item.name
                  ? 'border-4 border-red-500'
                  : ''
              }`}
              src={item.image}
              alt={item.name}
            />

            <h1 className='ml-7 font-bold text-xl'>
              {item.name}
            </h1>

          </div>

        ))}

      </div>

    </div>
  )
}

export default MenuCards