from lib import *
from pages123 import page1, page2, page3
from pages45 import page4, PAGE4_APP, page5, PAGE5_APP

out = []
out.append(write_page("conceito-metricas-matriz-confusao.html", "Matriz de confusão: VP, VN, FP, FN", page1(), PICKER_JS + SIMPLE_APP))
out.append(write_page("conceito-metricas-acuracia-precisao-recall-f1.html", "Acurácia, precisão, recall e F1", page2(), PICKER_JS + SIMPLE_APP))
out.append(write_page("conceito-metricas-multiclasse-averaging.html", "Métricas multiclasse: macro, micro e ponderada", page3(), PICKER_JS + SIMPLE_APP))
out.append(write_page("calculo-metricas-completo.html", "Cálculo completo de métricas de classificação", page4(), PAGE4_APP))
out.append(write_page("gabarito-av1-q3.html", "Gabarito animado: AV1 Parte 1, Questão 3", page5(), PAGE5_APP))
for p in out: print(p, os.path.getsize(p))
