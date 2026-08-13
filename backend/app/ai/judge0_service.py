import os
import requests

JUDGE0_API_URL = os.getenv('JUDGE0_API_URL')

LANGUAGE_MAP = {
    'python': 71,
    'javascript': 63,
    'java': 62,
    'cpp': 54,
}

SAMPLE_PROBLEM = {
    'id': 1,
    'title': 'Array Sum',
    'description': 'Read integers from input and print the sum.',
    'stdin': '1 2 3 4',
    'expected_output': '10',
    'language': 'python',
}

def create_problem():
    return SAMPLE_PROBLEM

def run_code(language: str, source_code: str, stdin: str | None = ''):
    language_id = LANGUAGE_MAP.get(language.lower())
    if not language_id:
        return {'error': 'Unsupported language'}

    payload = {
        'language_id': language_id,
        'source_code': source_code,
        'stdin': stdin or '',
        'expected_output': '',
    }
    response = requests.post(f'{JUDGE0_API_URL}/submissions?wait=true', json=payload)
    if response.status_code != 201 and response.status_code != 200:
        return {'error': 'Judge0 request failed'}
    data = response.json()
    return {
        'stdout': data.get('stdout'),
        'stderr': data.get('stderr'),
        'status': data.get('status', {}).get('description'),
        'compile_output': data.get('compile_output'),
    }

def submit_code(language: str, source_code: str, stdin: str | None, expected_output: str):
    result = run_code(language, source_code, stdin)
    result['expected_output'] = expected_output
    return result
