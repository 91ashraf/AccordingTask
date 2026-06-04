import React from "react";

interface AccordionItemProps {
    id: string;
    title: string;
    content: string;
    isOpen: boolean;
    onToggle: (id: string) => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
    id,
    title,
    content,
    isOpen,
    onToggle,
}) => {
    return (
        <div className="accordion-item">
            <button
                className={`accordion-header ${isOpen ? "open" : ""}`}
                onClick={() => onToggle(id)}
                aria-expanded={isOpen}
                aria-controls={`accordion-body-${id}`}
            >
                {title}
                <span className={`accordion-icon ${isOpen ? "open" : ""}`}>
                    {isOpen ? "▲" : "▼"}
                </span>
            </button>
            <div
                id={`accordion-body-${id}`}
                className={`accordion-body ${isOpen ? "open" : ""}`}
                role="region"
            >
                {content}
            </div>
        </div>
    );
};

export default AccordionItem;
