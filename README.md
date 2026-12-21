# Dajin Lee · Research portfolio

GitHub Pages 사이트 소스입니다. 공개 주소는 https://leerubi.github.io/ 입니다.

## GitHub에 직접 업로드

1. 저장소 https://github.com/leerubi/leerubi.github.io 의 main 브랜치에서 Add file → Upload files를 엽니다.
2. 이 폴더 안의 파일과 폴더를 모두 업로드 영역으로 끌어다 놓습니다. 폴더 구조를 유지하세요.
3. index.html이 저장소 최상위에 있고, assets와 projects가 그 옆에 있어야 합니다. leerubi.github.io 폴더 자체를 한 단계 안쪽에 넣지 마세요.
4. 기존 파일을 덮어쓰고 변경을 커밋합니다. 업로드가 끝나면 GitHub Pages 배포 후 https://leerubi.github.io/ 에서 확인합니다.

## 홈페이지 수정

GitHub에서 파일을 열고 연필 버튼으로 수정한 뒤 main 브랜치에 커밋하면 변경 사항이 배포됩니다.

| 수정할 내용 | 파일 |
| --- | --- |
| 홈 소개, 연락처, 연구 분야와 대표 프로젝트 | [index.html](index.html) |
| 논문 목록과 논문 링크 | [publications.html](publications.html) |
| 이력과 CV 다운로드 링크 | [cv.html](cv.html) |
| 프로젝트별 설명과 그림 | [projects/](projects/) |
| 색, 글꼴, 여백, 모바일 레이아웃 | [assets/style.css](assets/style.css) |
| 사진과 연구 이미지 | [assets/images/](assets/images/) |
| 동영상 재생 버튼 | [assets/site.js](assets/site.js) |

같은 논문이 여러 페이지에 표시되면 각 HTML 파일의 제목과 링크를 함께 수정하세요. 사진을 교체할 때는 이미지 설명(alt)도 확인하세요.

로컬 미리보기는 이 폴더에서 python -m http.server 8000을 실행하고 브라우저에서 http://localhost:8000/ 을 여세요.
