CREATE POLICY "Admins can delete quiz responses"
ON public.quiz_responses
FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));