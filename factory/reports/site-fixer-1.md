# site fixer, round 1 (findings site-1)
- R6d search: fixed in 0100bc7 (word index plus whole-word matching for short queries; labels and sigles are searchable).
- 404 FR: e6938e6. Home hint and sous-domaines « · »: 897d768. README stop: 038b0d7.
- Tests: tests/site.test.mjs gives 514/0 on the fixed build. Against the old build, 28+ of the new checks fail.
