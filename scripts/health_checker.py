import requests
import time

URL = "https://opensource-demo.orangehrmlive.com"

try:
    print("Checking application health...\n")

    start_time = time.time()

    response = requests.get(URL, timeout=10)

    end_time = time.time()

    response_time = end_time - start_time

    print(f"URL                : {URL}")
    print(f"Status Code        : {response.status_code}")
    print(f"Response Time      : {response_time:.2f} seconds")

    if 200 <= response.status_code < 300:
        print("Application Status : UP")
        print("Health Check       : PASSED")
    else:
        print("Application Status : DOWN")
        print("Health Check       : FAILED")

except requests.exceptions.RequestException as error:
    print("Application Status : DOWN")
    print(f"Error              : {error}")