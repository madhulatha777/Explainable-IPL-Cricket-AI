import datetime
from google.adk.agents import Agent

def get_current_time(city: str) -> dict:
    """
    Get the current time for a given city.
    
    Args:
        city (str): The name of the city to get the time for. Supported cities: New York, London, Tokyo.
        
    Returns:
        dict: A dictionary containing a 'status' key ('success' or 'error'). 
              On success, it includes the current time. On error, it includes an error message.
    """
    # Mock data timezone offsets based on UTC
    city_lower = city.lower()
    now = datetime.datetime.now(datetime.timezone.utc)
    
    if "new york" in city_lower:
        # NY is UTC-4 (EDT)
        tz_time = now - datetime.timedelta(hours=4)
        return {"status": "success", "time": tz_time.strftime("%Y-%m-%d %H:%M:%S"), "timezone": "EDT"}
    elif "london" in city_lower:
        # London is UTC+1 (BST)
        tz_time = now + datetime.timedelta(hours=1)
        return {"status": "success", "time": tz_time.strftime("%Y-%m-%d %H:%M:%S"), "timezone": "BST"}
    elif "tokyo" in city_lower:
        # Tokyo is UTC+9 (JST)
        tz_time = now + datetime.timedelta(hours=9)
        return {"status": "success", "time": tz_time.strftime("%Y-%m-%d %H:%M:%S"), "timezone": "JST"}
    else:
        return {"status": "error", "message": f"Time data not available for city: {city}"}

def get_weather(city: str) -> dict:
    """
    Get the current weather conditions for a given city.
    
    Args:
        city (str): The name of the city to get the weather for. Supported cities: New York, London, Tokyo.
        
    Returns:
        dict: A dictionary containing a 'status' key ('success' or 'error'). 
              On success, it includes the temperature and condition. On error, it includes an error message.
    """
    city_lower = city.lower()
    
    if "new york" in city_lower:
        return {"status": "success", "data": {"temperature": "22°C", "condition": "Partly Cloudy"}}
    elif "london" in city_lower:
        return {"status": "success", "data": {"temperature": "15°C", "condition": "Rainy"}}
    elif "tokyo" in city_lower:
        return {"status": "success", "data": {"temperature": "26°C", "condition": "Sunny"}}
    else:
        return {"status": "error", "message": f"Weather data not available for city: {city}"}

root_agent = Agent(
    model='gemini-flash-latest',
    name='weather_time_agent',
    description='An agent that can provide the current weather and time for selected cities.',
    instruction='You are a helpful assistant. Use the provided tools to answer questions about the current time and weather concisely.',
    tools=[get_current_time, get_weather]
)
