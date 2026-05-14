package arotec.gajoMob.dao;

import java.util.List;
import java.util.Map;

public interface testDao {
  List<Map<String, Object>> getTag();
  
  Map<String, Object> getSession(Map<String, Object> paramMap);
  List<Map<String, Object>> getAlarm(Map<String, Object> paramMap);


}
