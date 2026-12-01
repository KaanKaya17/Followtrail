"""Hourly and 24-hour request counts shown on the overview. Offline only."""
import tempfile
import unittest

from engine import Engine
import request_budget


class RequestQuotaTests(unittest.TestCase):
    def test_usage_counts_each_rolling_window_for_the_account_and_the_device(self):
        now = 1800000000.0
        gate = {'requestTimes': [now - 90000, now - 7200, now - 1800, now - 60, now + 30],
                'accountRequestTimes': {'100': [now - 7200, now - 60], '200': [now - 1800]}}
        self.assertEqual(request_budget.usage(gate, '100', now),
                         {'accountHourUsed': 1, 'accountDayUsed': 2, 'sharedHourUsed': 3, 'sharedDayUsed': 4,
                          'accountHourFreeAt': 0, 'accountDayFreeAt': 0,
                          'accountHourClearAt': now + 3540, 'accountDayClearAt': now + 86340})
        self.assertEqual(request_budget.usage(gate, None, now)['accountDayUsed'], 0)
        self.assertEqual(request_budget.usage({}, '100', now),
                         {'accountHourUsed': 0, 'accountDayUsed': 0, 'sharedHourUsed': 0, 'sharedDayUsed': 0,
                          'accountHourFreeAt': 0, 'accountDayFreeAt': 0,
                          'accountHourClearAt': 0, 'accountDayClearAt': 0})

    def test_a_full_window_frees_when_its_oldest_counted_request_ages_out(self):
        now = 1800000000.0
        hourly = request_budget.ACCOUNT[0]
        times = [now - 7200] + [now - 3000 + n for n in range(hourly + 2)]
        budget = request_budget.usage({'accountRequestTimes': {'100': times}}, '100', now)
        self.assertEqual(budget['accountHourUsed'], hourly + 2)
        # Two extra requests must age out first, so room opens at the third oldest one.
        self.assertEqual(budget['accountHourFreeAt'], now - 3000 + 2 + 3600)
        self.assertEqual(budget['accountHourFreeAt'],
                         request_budget.available_at(times, now, (hourly, request_budget.ACCOUNT[1])))
        self.assertEqual(budget['accountHourClearAt'], times[-1] + 3600)
        self.assertEqual(budget['accountDayFreeAt'], 0)
        self.assertEqual(budget['accountDayClearAt'], times[-1] + 86400)

    def test_snapshot_carries_counts_next_to_the_limits(self):
        with tempfile.TemporaryDirectory(prefix='TrackerQA-') as home:
            engine = Engine(home, clock=lambda: 1800000000.0)
            budget = engine.snapshot()['requestBudget']
            self.assertEqual((budget['accountHourUsed'], budget['sharedDayUsed']), (0, 0))
            self.assertEqual((budget['accountHourly'], budget['accountDaily']), request_budget.ACCOUNT)


if __name__ == '__main__':
    unittest.main()
