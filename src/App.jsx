import ProfileCard from "./ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="cards-container">
      <ProfileCard
        name="George Russell"
        title="Formula 1 Driver"
        imageUrl="https://img2.51gt3.com/rac/racer/202503/f10f01a1704147ca90ab3a4325f38785.png"
      />

      <ProfileCard
        name="Mike Taslakjian"
        title="JS developer"
        imageUrl="https://media.licdn.com/dms/image/v2/D4E03AQFtUcm6Jt32Cg/profile-displayphoto-scale_200_200/B4EZnnJK7XIIAY-/0/1760519565939?e=2147483647&v=beta&t=wFIDWYFbKutjfF2SeI_Bk9BJ3NLbI4IcuOcJ7mMF0Zw"
      />

      <ProfileCard
        name="Mariam Pashayan"
        title="JS developer, singer"
        imageUrl="https://media.licdn.com/dms/image/v2/D4D03AQGfECynjVwFvA/profile-displayphoto-scale_200_200/B4DZnoM35YIAAg-/0/1760537314760?e=2147483647&v=beta&t=wy1AndXVb0HHe_h0BXlxqp1ItQNQdAZ-JZrZORjhv-I"
      />
    </div>
  );
}

export default App;
