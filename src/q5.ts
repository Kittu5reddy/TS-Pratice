//  Temperature Converter Convert Celsius to Fahrenheit and vice versa with typed parameters and returns.


type TemperatureConverter = (temperature: number) => number;

const celsiusToFahrenheit: TemperatureConverter = (celsius) => {
    return (celsius * 9 / 5) + 32;
};

const fahrenheitToCelsius: TemperatureConverter = (fahrenheit) => {
    return (fahrenheit - 32) * 5 / 9;
};