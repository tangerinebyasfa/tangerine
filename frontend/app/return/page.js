import PolicyPage from "../../components/policy/PolicyPage";

export default function ReturnsPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Help"
      title="Return & Exchange Policy"
      sections={[
        {
          title: "Final Sales",
          paragraphs: [
            "At Tangerine Fashion World, all sales are final, and we do not accept returns or exchanges once goods are sold.",
            "Because each piece is carefully inspected before dispatch, we encourage you to review size charts, product descriptions, and fabric details thoroughly before placing your order.",
          ],
        },
        {
          title: "Damaged or Incorrect Items",
          paragraphs: [
            "In the rare event that you receive a damaged or incorrect item, please contact our customer support team within 24 hours of delivery with your order details and clear photos or an unboxing video so we can assist you.",
          ],
        },
      ]}
    />
  );
}
