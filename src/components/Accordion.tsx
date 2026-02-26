import { useState } from "react"

export interface AccordianItem {
    id?: string | number;
    question: string;
    answer: string;
}

export interface AccordionProps extends AccordianItem {
    isActive?: boolean;
    onClick?: () => void;
}

export const faqData: AccordionProps[] = [
    {
        id: 1,
        question: "What is your return policy?",
        answer: "We offer a 7-day return policy for unused items in their original packaging."
    },
    {
        id: 2,
        question: "How long does delivery take?",
        answer: "Standard delivery usually takes 3-5 business days depending on your location."
    },
    {
        id: 3,
        question: "Do you offer international shipping?",
        answer: "Yes, we ship to selected international countries with additional shipping charges."
    },
    {
        id: 4,
        question: "How can I track my order?",
        answer: "Once your order is shipped, you will receive a tracking link via email or SMS."
    },
    {
        id: 5,
        question: "What payment methods are accepted?",
        answer: "We accept credit cards, debit cards, UPI, net banking, and cash on delivery."
    }
];

const Accordion = ({ question, answer, id, isActive, onClick }: AccordionProps) => {
    return (
        <div style={{
            width: '400px',
            backgroundColor: "gray",
            cursor: "pointer",
            marginBottom: "10px",
            padding: "10px"
        }} onClick={onClick}>
            {
                isActive ? (
                    <div style={{ padding: "10px" }}>
                        <h3>{question}</h3>
                        <p>{answer}</p>
                    </div>
                ) : (
                    <h3>{question}</h3>
                )
            }
        </div>
    )
}

export default function AccordianRender() {
    const [activeIndex, setActiveIndex] = useState<string | number | null | undefined>(null);

    return (
        <div>
            <h1 style={{ marginBottom: "100px" }}>Accordian</h1>
            {faqData && faqData.map((item) => (
                <Accordion key={item.id} {...item}
                    isActive={activeIndex === item.id} onClick={() => setActiveIndex(item.id === activeIndex ? null : item.id)} />
            ))}
        </div>
    )
}


