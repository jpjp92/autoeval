"""생성 미리보기 total은 limit과 무관하게 전체 QA 수여야 한다.

Run: python -m unittest backend.tests.test_generation_preview
"""
import unittest

from backend.generators.preview import count_generated_qa


class CountGeneratedQaTests(unittest.TestCase):
    def test_counts_all_chunks(self):
        chunks = [{"qa_list": [{}, {}]}, {"qa_list": [{}, {}]}, {"qa_list": [{}]}, {"qa_list": None}, {}]
        self.assertEqual(count_generated_qa(chunks), 5)

    def test_empty(self):
        self.assertEqual(count_generated_qa(None), 0)
        self.assertEqual(count_generated_qa([]), 0)


if __name__ == "__main__":
    unittest.main()
