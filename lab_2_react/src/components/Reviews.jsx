import { useState, useEffect } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/11/comments"
        );

        if (!response.ok) {
          throw new Error("Помилка сервера");
        }

        const data = await response.json();
        setReviews(data);

      } catch (error) {
        setError(true);
      }
    }

    loadReviews();
  }, []);

  return (
    <section className="col-span-full bg-[#101814]
      text-gray-300 p-6 border border-[#273831] rounded-xl">

      <h2 className="text-xl font-bold text-white mb-4">
        <span className="text-[#65ffa3] text-sm font-mono">
          06 /
        </span>
        {" "}Відгуки роботодавців
      </h2>

      {error && <p>Не вдалося завантажити відгуки.</p>}

      {reviews.map((review) => (
        <div
          key={review.id}
          className="py-4 border-b border-[#273831]
            last:border-b-0"
        >
          <h3 className="font-bold text-white">
            {review.name}
          </h3>

          <p className="text-[#65ffa3] text-sm mb-2">
            {review.email}
          </p>

          <p>{review.body}</p>
        </div>
      ))}
    </section>
  );
}