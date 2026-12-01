"""생성 결과 미리보기 헬퍼 (외부 의존성 없음)."""
from typing import Any, Dict, List, Optional


def count_generated_qa(chunks: Optional[List[Dict[str, Any]]]) -> int:
    """생성된 QA 전체 수. 미리보기 limit과 무관하게 모든 청크를 센다."""
    return sum(len(c.get("qa_list") or []) for c in chunks or [])
