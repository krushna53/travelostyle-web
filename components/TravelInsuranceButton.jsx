import { TRAVEL_INSURANCE_URL } from "@/lib/insurance";

// "Get a quote" button to the partner insurance page, opened in a new tab.
export default function TravelInsuranceButton({
  children = "Get a Travel Insurance Quote",
  className = "",
}) {
  return (
    <a
      href={TRAVEL_INSURANCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-[#2D3482] px-6 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#252b78] ${className}`}
    >
      {children}
    </a>
  );
}
