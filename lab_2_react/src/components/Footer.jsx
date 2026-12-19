import { useState, useEffect } from "react";

export default function Footer() {
  const [systemInfo, setSystemInfo] = useState({});

  useEffect(() => {
    const info = {
      "Платформа": navigator.platform,
      "Операційна система":
        navigator.userAgentData?.platform || navigator.platform,
      "Браузер": navigator.userAgent,
      "Версія браузера": navigator.appVersion,
      "Мова браузера": navigator.language,
      "Логічні процесори": navigator.hardwareConcurrency,
      "Роздільна здатність": screen.width + " x " + screen.height,
      "Cookies": navigator.cookieEnabled ? "Увімкнено" : "Вимкнено",
      "Часовий пояс":
        Intl.DateTimeFormat().resolvedOptions().timeZone
    };

    localStorage.setItem("systemInfo", JSON.stringify(info));

    const savedInfo = JSON.parse(
      localStorage.getItem("systemInfo")
    );

    setSystemInfo(savedInfo);
  }, []);

  return (
    <footer className="bg-[#090f0c] text-gray-300
      border-t border-[#273831] px-8 py-5 text-sm">

      <div className="flex justify-between items-center">
        <p className="font-bold">
          2026 — Проців Назарій
        </p>

        <a
          href="https://lpnu.ua/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#65ffa3] hover:underline"
        >
          Сайт університету
        </a>
      </div>

      <div className="mt-5 pt-4 border-t border-[#273831]">
        <h3 className="text-[#65ffa3] font-bold mb-3">
          Інформація про систему
        </h3>

        {Object.entries(systemInfo).map(([key, value]) => (
          <p key={key} className="mb-1 break-words">
            {key}: {value}
          </p>
        ))}
      </div>

    </footer>
  );
}