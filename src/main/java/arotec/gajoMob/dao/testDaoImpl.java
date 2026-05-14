package arotec.gajoMob.dao;

import org.apache.ibatis.session.SqlSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@Repository
public class testDaoImpl implements testDao {
  @Autowired
  @Resource(name = "sqlSession")
  private SqlSession sqlsession;
  
  private static final String namespace = "arotec.gajoMob.mapper";
  
  public List<Map<String, Object>> getTag() {
    return this.sqlsession.selectList("arotec.gajoMob.mapper.getTag");
  }
  
  public Map<String, Object> getSession(Map<String, Object> map) {
    return (Map<String, Object>)this.sqlsession.selectOne("arotec.gajoMob.mapper.getSession", map);
  }

  @Override
  public List<Map<String, Object>> getAlarm(Map<String, Object> map) {
    return this.sqlsession.selectList("arotec.gajoMob.mapper.getAlarm",map);
  }
}
