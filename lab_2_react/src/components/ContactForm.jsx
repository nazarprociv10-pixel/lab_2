import { useState, useEffect } from "react";

export default function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70
      flex items-center justify-center z-50 p-4">

      <div className="bg-[#101814] text-white p-8
        rounded-xl border border-[#273831]
        w-full max-w-md max-h-[90vh] overflow-y-auto">

        <h2 className="text-2xl font-bold text-[#65ffa3]
          text-center mb-5">
          Зворотний зв’язок
        </h2>

        <form
          action="https://formspree.io/f/mkjbzeep"
          method="POST"
          className="flex flex-col gap-3"
        >
          <label>Ім’я</label>
          <input
            type="text"
            name="name"
            required
            className="bg-[#090f0c] border border-[#273831]
              rounded-md p-3 focus:outline-[#65ffa3]"
          />

          <label>Електронна пошта</label>
          <input
            type="email"
            name="email"
            required
            className="bg-[#090f0c] border border-[#273831]
              rounded-md p-3 focus:outline-[#65ffa3]"
          />

          <label>Номер телефону</label>
          <input
            type="tel"
            name="phone"
            required
            className="bg-[#090f0c] border border-[#273831]
              rounded-md p-3 focus:outline-[#65ffa3]"
          />

          <label>Повідомлення</label>
          <textarea
            name="message"
            rows="4"
            required
            className="bg-[#090f0c] border border-[#273831]
              rounded-md p-3 focus:outline-[#65ffa3]"
          />

          <div className="flex gap-4 mt-3">
            <button
              type="submit"
              className="flex-1 bg-[#65ffa3] text-black
                font-bold p-3 rounded-md cursor-pointer
                hover:opacity-80"
            >
              Надіслати
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 bg-[#273831] text-white
                font-bold p-3 rounded-md cursor-pointer
                hover:opacity-80"
            >
              Закрити
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}