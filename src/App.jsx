import { useState } from "react";
import "./App.css"
import axios from "axios";

function App() {
  const [userMeal, setUserMeal] = useState("")
  const [Meals, setMeals] = useState([])

  async function getMeals(e) {
    e.preventDefault()
    try {
      const mealRes = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${userMeal}`)
      setMeals(mealRes.data.meals || [])
    } catch (err) {
      alert("Something went wrong, try again later")
    }
  }
  return (
    <>
      <div className="max-w-sm rounded overflow-hidden shadow-lg">
        <img className="w-full" src="/img/card-top.jpg" alt="Sunset in the mountains" />
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">The Coldest Sunset</div>
          <p className="text-gray-700 text-base">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
        </div>
        <div className="px-6 pt-4 pb-2">
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#photography</span>
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#travel</span>
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#winter</span>
        </div>
      </div>
      <form onSubmit={getMeals}>
        <input type="text" name="meal" id="meal" value={userMeal} onChange={(e) => setUserMeal(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <div>
        {Meals.map((ml) => {
          return (
            <div key={ml.idMeal}>
              <img src={ml.strMealThumb} alt={ml.strMeal} width={100} />
              <h3>{ml.strMeal}</h3>
            </div>
          )
        })}
      </div>
    </>

  )
}
export default App