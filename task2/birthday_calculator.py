import datetime
from typing import Tuple

def is_valid_date(day: int, month: int, year: int) -> bool:
    """
    Проверяет, существует ли введенная дата
    Возвращает True, если дата корректна, False - если нет
    """
    try:
        datetime.date(year, month, day)
        return True
    except ValueError:
        return False

def get_user_birthday() -> Tuple[int, int, int]:
    """
    Запрашивает у пользователя день, месяц и год рождения
    Возвращает кортеж (день, месяц, год)
    """
    print("Введите дату вашего рождения:")
    
    current_year = datetime.date.today().year
    
    while True:
        try:
            day = int(input("День (1-31): "))
            if 1 <= day <= 31:
                break
            else:
                print("День должен быть от 1 до 31")
        except ValueError:
            print("Пожалуйста, введите корректное число")
    
    while True:
        try:
            month = int(input("Месяц (1-12): "))
            if 1 <= month <= 12:
                break
            else:
                print("Месяц должен быть от 1 до 12")
        except ValueError:
            print("Пожалуйста, введите корректное число")
    
    while True:
        try:
            year = int(input(f"Год (1900-{current_year}): "))
            if 1900 <= year <= current_year:
                # Проверяем, существует ли такая дата
                if is_valid_date(day, month, year):
                    break
                else:
                    print(f"Такой даты не существует ({day:02d}.{month:02d}.{year}). Попробуйте снова.")
                    # Сбрасываем ввод дня и месяца для повторного ввода
                    day = int(input("День (1-31): "))
                    month = int(input("Месяц (1-12): "))
            else:
                print(f"Год должен быть от 1900 до {current_year}")
        except ValueError:
            print("Пожалуйста, введите корректное число")
    
    return day, month, year

def get_day_of_week(day: int, month: int, year: int) -> str:
    """
    Определяет день недели для заданной даты
    Возвращает название дня недели на русском языке
    """
    try:
        date_obj = datetime.date(year, month, day)
        days = {
            0: "Понедельник",
            1: "Вторник", 
            2: "Среда",
            3: "Четверг",
            4: "Пятница",
            5: "Суббота",
            6: "Воскресенье"
        }
        # datetime.weekday() возвращает 0-6 (понедельник = 0)
        return days[date_obj.weekday()]
    except ValueError:
        return "Некорректная дата"

def is_leap_year(year: int) -> bool:
    """
    Определяет, является ли год високосным
    """
    if year % 4 != 0:
        return False
    elif year % 100 != 0:
        return True
    elif year % 400 != 0:
        return False
    else:
        return True

def calculate_age(day: int, month: int, year: int) -> int:
    """
    Вычисляет возраст пользователя
    """
    try:
        birth_date = datetime.date(year, month, day)
        today = datetime.date.today()
        age = today.year - birth_date.year
        
        # Проверяем, был ли уже день рождения в этом году
        if today.month < birth_date.month or (today.month == birth_date.month and today.day < birth_date.day):
            age -= 1
            
        return age
    except ValueError:
        return -1

def print_star_date(day: int, month: int, year: int):
    """
    Выводит дату рождения в формате дд мм гггг, где цифры прорисованы звёздочками
    """
    # Словарь для отображения цифр звездочками
    star_digits = {
        '0': [' *** ', '*   *', '*   *', '*   *', ' *** '],
        '1': ['  *  ', ' **  ', '  *  ', '  *  ', ' *** '],
        '2': [' *** ', '    *', ' *** ', '*    ', ' *** '],
        '3': [' *** ', '    *', ' *** ', '    *', ' *** '],
        '4': ['*   *', '*   *', ' *** ', '    *', '    *'],
        '5': [' *** ', '*    ', ' *** ', '    *', ' *** '],
        '6': [' *** ', '*    ', ' *** ', '*   *', ' *** '],
        '7': [' *** ', '    *', '   * ', '  *  ', ' *   '],
        '8': [' *** ', '*   *', ' *** ', '*   *', ' *** '],
        '9': [' *** ', '*   *', ' *** ', '    *', ' *** ']
    }
    
    # Форматируем дату
    date_str = f"{day:02d} {month:02d} {year:04d}"
    
    print("\nДата рождения в звездочках:")
    print("=" * 50)
    
    # Выводим каждую строку звездочек
    for row in range(5):
        line = ""
        for char in date_str:
            if char == ' ':
                line += "   "
            else:
                line += star_digits[char][row] + " "
        print(line)
    
    print("=" * 50)

def main():
    """
    Основная функция программы
    """
    print("=" * 50)
    print("ПРОГРАММА ДЛЯ РАБОТЫ С ДАТАМИ РОЖДЕНИЯ")
    print("=" * 50)
    
    # Получаем дату рождения от пользователя
    day, month, year = get_user_birthday()
    
    print(f"\nВы ввели дату: {day:02d}.{month:02d}.{year}")
    
    # Определяем день недели
    day_of_week = get_day_of_week(day, month, year)
    print(f"Это был: {day_of_week}")
    
    # Проверяем, високосный ли год
    leap_status = "високосный" if is_leap_year(year) else "не високосный"
    print(f"Год {year} был {leap_status}")
    
    # Вычисляем возраст
    age = calculate_age(day, month, year)
    if age >= 0:
        print(f"Ваш возраст: {age} лет")
    else:
        print("Не удалось вычислить возраст")
    
    # Выводим дату звездочками
    print_star_date(day, month, year)

if __name__ == "__main__":
    main() 