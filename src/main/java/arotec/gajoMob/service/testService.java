package arotec.gajoMob.service;

import java.util.List;
import java.util.Map;

public interface testService {
  List<Map<String, Object>> getTag();
  
  Map<String, Object> getSession(Map<String, Object> paramMap);

  List<Map<String, Object>> getAlarm(Map<String, Object> paramMap);

}
