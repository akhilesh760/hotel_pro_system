from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/foods")
def get_foods():
    return [
        {
            "category": "Momos & Nuggets",
            "items": [
                {
                    "name": "Cheese Corn Nuggets",
                    "type": "Veg",
                    "description": "Crispy nuggets filled with cheese",
                    "price": 129,
                    "img": "https://images.unsplash.com/photo-1604908176997-431e34fa2b16"
                },
                {
                    "name": "Chicken Nuggets",
                    "type": "Non-veg",
                    "description": "Crispy chicken nuggets",
                    "price": 149,
                    "img": "https://images.unsplash.com/photo-1606755962773-d324e3c4e7c4"
                },
                {
                    "name": "Veg Momos",
                    "type": "Veg",
                    "description": "Steamed veg dumplings",
                    "price": 99,
                    "img": "https://images.unsplash.com/photo-1630409346820-c6b33a62d69c"
                }
            ]
        },
        {
            "category": "Chicken Specialities",
            "items": [
                {
                    "name": "Chicken Wings",
                    "type": "Non-veg",
                    "description": "Spicy grilled wings",
                    "price": 99,
                    "img": "https://images.unsplash.com/photo-1562967916-eb82221dfb92"
                },
                {
                    "name": "Crispy Chicken",
                    "type": "Non-veg",
                    "description": "Crunchy chicken pieces",
                    "price": 179,
                    "img": "https://images.unsplash.com/photo-1606756790138-261d2b21cd46"
                }
            ]
        },
        {
            "category": "Sides & Extras",
            "items": [
                {
                    "name": "French Fries",
                    "type": "Veg",
                    "description": "Classic crispy fries",
                    "price": 99,
                    "img": "https://images.unsplash.com/photo-1550547660-d9450f859349"
                },
                {
                    "name": "Paneer Burger",
                    "type": "Veg",
                    "description": "Soft bun with paneer patty",
                    "price": 169,
                    "img": "https://images.unsplash.com/photo-1550547660-d9450f859349"
                },
                {
                    "name": "Chicken Burger",
                    "type": "Non-veg",
                    "description": "Juicy chicken burger",
                    "price": 189,
                    "img": "https://images.unsplash.com/photo-1550547660-d9450f859349"
                }
            ]
        }
    ]