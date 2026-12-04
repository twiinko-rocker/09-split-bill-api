export function validateSplitInput(body = {}) {
    const { total, people, tipPercent } = body;

    if (!Number.isFinite(total) || total <= 0) {
        return { valid: false, error: "Total must be a positive number." };
    }
    
    if (!Number.isInteger(people) || people < 1) {
        return { valid: false, error: "Number of people must be a positive integer." };
    }

    if (!Number.isFinite(tipPercent) || tipPercent < 0) {
        return { valid: false, error: "Tip percent must be a non-negative number." };
    }
    
    return { valid: true };

}