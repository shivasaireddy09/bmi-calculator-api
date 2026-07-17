def calculate_bmi(height, weight):
    result = weight/(height*height)
    if result < 18.5:
        category = "underweight"
        problem = "weak bones , low energy, poor immune system"
        advice = "Eat more nutrient-rich foods, add heathy proteins and fats, and do strength training  "
    elif result < 25:
        category = "normalweight"
        problem = "Lowest risk for weight-related health issues "
        advice = "keep eating healthy foods and stay active with regular exercise"
    elif result < 30:
        category = "overweight"
        problem = "higher risk of heart disease, high blood pressure, and type 2 diabetes"
        advice = "eat smaller portions, reduce sugary foods , and walk or exercise more days a week"
    else:
        category = "obesity"
        problem = "high risk of severe heart problems, stroke, joint pain,and breathing issues"
        advice = "talk to a doctor to build a safe plan for weight loss, diet changes, and physical activity "

    return {
        "BMI": round(result, 2),
        "height": height,
        "weight": weight,
        "category": category,
        "advice": advice,
        "problem": problem
    }
