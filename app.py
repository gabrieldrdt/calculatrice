from app import app as application
from cmath import isfinite
from flask import Flask, request, jsonify, render_template
import re

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    try:
        data = request.get_json()
        expression = data.get('expression', '')
        
        if not expression:
            return jsonify({'result': '0', 'error': None})
        
        # Validation de l'expression pour la sécurité
        if not re.match(r'^[\d\+\-\*/\.\s]+$', expression):
            return jsonify({'result': '0', 'error': 'Expression invalide'})
        
        # Évaluer l'expression
        result = eval(expression.replace('÷', '/'))
        if not isinstance(result, (int, float)) or not isfinite(result):
            return jsonify({'result': '0', 'error': 'Résultat invalide'})
        
        return jsonify({'result': str(result), 'error': None})
    except Exception as e:
        return jsonify({'result': '0', 'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True)