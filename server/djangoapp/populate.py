from .models import CarMake, CarModel


def initiate():
    data = {
        "Nissan": ["Pathfinder", "Qashqai", "XTRAIL"],
        "Mercedes": ["A-Class", "C-Class", "E-Class"],
        "Audi": ["A4", "A5", "A6"],
        "Kia": ["Sorrento", "Carnival", "Cerato"],
        "Toyota": ["Corolla", "Camry", "Kluger"],
    }
    for make_name, models in data.items():
        make = CarMake.objects.create(
            name=make_name, description=make_name + " cars")
        for model_name in models:
            CarModel.objects.create(car_make=make, name=model_name)
