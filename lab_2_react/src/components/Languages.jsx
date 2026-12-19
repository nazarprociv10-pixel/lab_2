export default function Languages() {
    return (
        <section className="col-span-full bg-[#101814]
            text-gray-300 p-6 border border-[#273831]
            rounded-xl hover:border-[#65ffa3]
            hover:-translate-y-1 hover:shadow-lg
            transition duration-300">

            <h2 className="text-xl font-bold text-white mb-4">
                <span className="text-[#65ffa3] text-sm font-mono">
                    05 /
                </span>
                {' '}Мови
            </h2>

            <ul className="flex flex-wrap gap-3">

                <li className="bg-[#102b1c] text-[#a3f8c5]
                    border border-[#28553b] rounded-lg
                    px-4 py-2 text-sm">
                    Українська
                </li>

                <li className="bg-[#102b1c] text-[#a3f8c5]
                    border border-[#28553b] rounded-lg
                    px-4 py-2 text-sm">
                    Англійська
                </li>

            </ul>

        </section>
    );
}